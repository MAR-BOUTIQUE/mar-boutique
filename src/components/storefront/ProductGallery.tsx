"use client";

import Image from "next/image";
import { imageSrc, imageStyle } from "@/lib/utils/image-focus";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";

interface Props {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: Props) {
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return (
      <div className="aspect-[3/4] bg-[#ECD6D1]/20 flex items-center justify-center">
        <span
          className="text-4xl text-[#7B7B7B]"
          style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
        >
          MB
        </span>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex flex-col gap-2 w-16 shrink-0">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-square w-full overflow-hidden border transition-colors",
                active === i
                  ? "border-[#252525]"
                  : "border-[#EDE3E0] hover:border-[#7B7B7B]"
              )}
            >
              <Image
                src={imageSrc(src)}
                alt={`${name} imagen ${i + 1}`}
                fill
                unoptimized
                className="object-cover"
                style={imageStyle(src)}
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}

      {/* Main image */}
      <div className="relative flex-1 aspect-[3/4] overflow-hidden bg-[#ECD6D1]/10">
        <Image
          src={imageSrc(images[active])}
          alt={name}
          fill
          unoptimized
          className="object-cover"
          style={imageStyle(images[active])}
          sizes="(max-width:1024px) 100vw, 50vw"
          priority
        />
      </div>
    </div>
  );
}
