"use client";

import type { ImageLoaderProps } from "next/image";

export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  if (!src.startsWith("https://cdn.sanity.io/")) {
    return `${src}?w=${width}`;
  }

  const url = new URL(src);
  const params = url.searchParams;
  const baseWidth = Number(params.get("w"));
  const baseHeight = Number(params.get("h"));

  if (!baseWidth || width < baseWidth) {
    params.set("w", String(width));
    if (baseWidth && baseHeight) {
      params.set("h", String(Math.round((baseHeight * width) / baseWidth)));
    }
  }
  params.set("q", String(quality ?? 75));
  params.set("auto", "format");

  return url.toString();
}
