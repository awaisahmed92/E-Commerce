"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ProductGallery({ images, badges }: { images: { url: string; alt?: string | null }[]; badges?: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const imgs = images.length ? images : [{ url: "", alt: "" }];
  return (
    <div className="flex gap-4">
      {imgs.length > 1 && (
        <div className="flex w-16 shrink-0 flex-col gap-3 sm:w-20">
          {imgs.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn("aspect-square overflow-hidden border bg-white", i === active ? "border-[#c4161c]" : "border-transparent")}
            >
              {img.url && <img src={img.url} alt="" className="h-full w-full object-contain" />}
            </button>
          ))}
        </div>
      )}
      <div className="relative min-w-0 flex-1">
        <div className="aspect-square overflow-hidden bg-white">
          {imgs[active]?.url ? (
            <img src={imgs[active].url} alt={imgs[active].alt || "Product image"} className="h-full w-full object-contain fade-in" key={active} />
          ) : (
            <div className="grid h-full place-items-center text-sm text-black/30">Khairpur Dates House</div>
          )}
        </div>
        {badges && <div className="absolute left-4 top-4 flex flex-col items-start gap-1.5">{badges}</div>}
      </div>
    </div>
  );
}
