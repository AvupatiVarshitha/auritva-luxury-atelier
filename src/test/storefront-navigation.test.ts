import { describe, expect, it } from "vitest";
import { productsForCollection } from "@/lib/storefront";

describe("shop category collections", () => {
  it.each([
    ["shirts", "Shirts"],
    ["outerwear", "Outerwear"],
    ["knitwear", "Knitwear"],
    ["trousers", "Trousers"],
  ])("returns only %s category products", (slug, category) => {
    const categoryProducts = productsForCollection(slug);

    expect(categoryProducts.length).toBeGreaterThan(0);
    expect(categoryProducts.every((product) => product.category === category)).toBe(true);
  });
});
