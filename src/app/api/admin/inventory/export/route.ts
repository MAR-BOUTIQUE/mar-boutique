import { NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { isAdminUser } from "@/lib/auth/admin";

// Supabase devuelve máximo 1000 filas por consulta: se pide por páginas para exportar todo
const PAGE_SIZE = 1000;

const PRODUCT_STATUS_LABEL: Record<string, string> = {
  active: "Activo",
  draft: "Borrador",
  archived: "Archivado",
};

const MONEY_FORMAT = '"$"#,##0';
const PERCENT_FORMAT = "0.0%";

// Aplica un formato numérico a columnas completas; las celdas vacías o de texto no cambian
function formatColumns(ws: XLSX.WorkSheet, columns: number[], format: string, rowCount: number) {
  for (let r = 1; r <= rowCount; r++) {
    for (const c of columns) {
      const cell = ws[XLSX.utils.encode_cell({ r, c })];
      if (cell?.t === "n") cell.z = format;
    }
  }
}

interface VariantRow {
  sku: string;
  price: number | null;
  stock: number;
  reserved: number;
  attributes: Record<string, string> | null;
  product: { id: string; name: string; status: string; base_price: number } | null;
}

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!isAdminUser(user)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const service = createServiceClient();

  const variants: VariantRow[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await service
      .from("product_variants")
      .select("sku, price, stock, reserved, attributes, product:products(id, name, status, base_price)")
      .order("id")
      .range(from, from + PAGE_SIZE - 1);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    variants.push(...((data ?? []) as unknown as VariantRow[]));
    if ((data?.length ?? 0) < PAGE_SIZE) break;
  }

  const costByProduct = new Map<string, number>();
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await service
      .from("product_costs")
      .select("product_id, cost")
      .order("product_id")
      .range(from, from + PAGE_SIZE - 1);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    for (const c of data ?? []) costByProduct.set(c.product_id, Number(c.cost));
    if ((data?.length ?? 0) < PAGE_SIZE) break;
  }

  const headers = [
    "Producto",
    "SKU",
    "Talla",
    "Color",
    "Estado",
    "Stock",
    "Reservado",
    "Disponible",
    "Precio",
    "Costo",
    "Valor a precio",
    "Valor a costo",
    "Ganancia por unidad",
    "Margen",
    "Ganancia potencial",
  ];

  // Totales. Costo, ganancia y margen solo suman variantes con costo cargado.
  const totals = { stock: 0, reserved: 0, available: 0, priceValue: 0, pricedWithCost: 0, costValue: 0 };
  const productIds = new Set<string>();
  const productsWithoutCost = new Set<string>();
  let unitsWithoutCost = 0;

  const rows = variants
    .sort((a, b) =>
      (a.product?.name ?? "").localeCompare(b.product?.name ?? "", "es") || a.sku.localeCompare(b.sku)
    )
    .map((v) => {
      const price = Number(v.price ?? v.product?.base_price ?? 0);
      const cost = v.product ? costByProduct.get(v.product.id) : undefined;
      const available = Math.max(0, v.stock - v.reserved);

      totals.stock += v.stock;
      totals.reserved += v.reserved;
      totals.available += available;
      totals.priceValue += price * v.stock;
      if (v.product) productIds.add(v.product.id);
      if (cost === undefined) {
        unitsWithoutCost += v.stock;
        if (v.product) productsWithoutCost.add(v.product.id);
      } else {
        totals.pricedWithCost += price * v.stock;
        totals.costValue += cost * v.stock;
      }

      return [
        v.product?.name ?? "—",
        v.sku,
        v.attributes?.talla ?? "",
        v.attributes?.color ?? "",
        PRODUCT_STATUS_LABEL[v.product?.status ?? ""] ?? v.product?.status ?? "",
        v.stock,
        v.reserved,
        available,
        price,
        // Sin costo cargado la celda queda vacía: un 0 falsearía el valor del inventario
        cost ?? "",
        price * v.stock,
        cost === undefined ? "" : cost * v.stock,
        cost === undefined ? "" : price - cost,
        // Margen sobre el precio de venta
        cost === undefined || price === 0 ? "" : (price - cost) / price,
        cost === undefined ? "" : (price - cost) * v.stock,
      ];
    });

  const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
  ws["!cols"] = [32, 18, 8, 14, 11, 8, 10, 11, 12, 12, 15, 14, 20, 9, 19].map((wch) => ({ wch }));
  formatColumns(ws, [8, 9, 10, 11, 12, 14], MONEY_FORMAT, rows.length);
  formatColumns(ws, [13], PERCENT_FORMAT, rows.length);

  const profit = totals.pricedWithCost - totals.costValue;
  const summary: [string, number | string, string?][] = [
    ["Productos", productIds.size],
    ["Variantes", variants.length],
    ["Unidades en stock", totals.stock],
    ["Unidades reservadas", totals.reserved],
    ["Unidades disponibles", totals.available],
    ["Valor total a precio de venta", totals.priceValue, MONEY_FORMAT],
    ["", ""],
    ["Solo productos con costo cargado", ""],
    ["Valor a precio de venta", totals.pricedWithCost, MONEY_FORMAT],
    ["Valor a costo (inversión)", totals.costValue, MONEY_FORMAT],
    ["Ganancia potencial", profit, MONEY_FORMAT],
    ["Margen sobre la venta", totals.pricedWithCost ? profit / totals.pricedWithCost : "", PERCENT_FORMAT],
    ["Rentabilidad sobre el costo", totals.costValue ? profit / totals.costValue : "", PERCENT_FORMAT],
    ["", ""],
    ["Productos sin costo cargado", productsWithoutCost.size],
    ["Unidades sin costo cargado", unitsWithoutCost],
  ];
  const summaryWs = XLSX.utils.aoa_to_sheet([
    ["Resumen del inventario", ""],
    ...summary.map(([label, value]) => [label, value]),
  ]);
  summaryWs["!cols"] = [{ wch: 36 }, { wch: 20 }];
  summary.forEach(([, , format], i) => {
    const cell = summaryWs[XLSX.utils.encode_cell({ r: i + 1, c: 1 })];
    if (format && cell?.t === "n") cell.z = format;
  });

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, summaryWs, "Resumen");
  XLSX.utils.book_append_sheet(wb, ws, "Inventario");

  const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Bogota" });

  return new NextResponse(buf, {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="inventario_mar_boutique_${today}.xlsx"`,
    },
  });
}
