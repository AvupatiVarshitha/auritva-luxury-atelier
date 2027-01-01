import type { ComponentProps } from "react";
import { getResponsiveProductImageSources } from "@/lib/storefront";

type ProductImageProps = Omit<ComponentProps<"img">, "src" | "srcSet" | "sizes" | "alt"> & {
  src: string;
  alt: string;
  sizes: string;
  pictureClassName?: string;
};

export function ProductImage({
  src,
  alt,
  sizes,
  pictureClassName,
  ...imageProps
}: ProductImageProps) {
  const sources = getResponsiveProductImageSources(src);

  return (
    <picture className={pictureClassName}>
      {sources && <source type="image/avif" srcSet={sources.avif} sizes={sizes} />}
      {sources && <source type="image/jpeg" srcSet={sources.jpeg} sizes={sizes} />}
      <img
        {...imageProps}
        src={src}
        alt={alt}
        sizes={sizes}
        decoding={imageProps.decoding ?? "async"}
      />
    </picture>
  );
}
