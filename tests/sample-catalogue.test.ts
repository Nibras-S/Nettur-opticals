import test from "node:test";
import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { products } from "../data/products.ts";
import { frameShapes } from "../data/discovery.ts";
test("every visible shape has a sample product with a local image", async () => {
  for (const shape of frameShapes) {
    const matches = products.filter(
      (p) => p.silhouette.toLowerCase() === shape.name.toLowerCase(),
    );
    assert.ok(matches.length > 0, `Missing demo product for ${shape.name}`);
    for (const product of matches) {
      assert.ok(product.image.startsWith("/images/"));
      await access(new URL("../public" + product.image, import.meta.url));
    }
  }
  assert.equal(
    new Set(products.map((p) => p.slug)).size,
    products.length,
    "Product URLs must be unique",
  );
});
