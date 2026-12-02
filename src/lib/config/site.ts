// URL pública del sitio (sitemap, robots). Se configura con NEXT_PUBLIC_SITE_URL en Vercel.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mar-boutique.com").replace(/\/$/, "");
