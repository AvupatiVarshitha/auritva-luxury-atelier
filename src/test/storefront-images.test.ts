import { stat } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getResponsiveProductImageSources, products } from "@/lib/storefront";

describe("responsive product images", () => {
  it("provides smaller format variants for every product and gallery image", async () => {
    const images = new Set(products.flatMap((product) => [product.image, ...product.gallery]));

    for (const image of images) {
      const sources = getResponsiveProductImageSources(image);
      if (!sources) throw new Error(`Missing responsive image sources for ${image}`);

      for (const srcSet of Object.values(sources)) {
        const candidates = srcSet.split(",").map((candidate) => candidate.trim().split(/\s+/)[0]);
        for (const candidate of candidates) {
          if (!candidate.startsWith("/product-images/")) continue;
          const file = join(process.cwd(), "public", candidate.slice(1));
          const { size } = await stat(file);
          expect(size).toBeGreaterThan(0);
          if (candidate.includes("-360.")) expect(size).toBeLessThan(60 * 1024);
        }
      }
    }
  });
});
