import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("favicon embeds RGBA PNGs compatible with the Turbopack ICO decoder", async () => {
  const ico = await readFile(new URL("../app/favicon.ico", import.meta.url));
  assert.equal(ico.readUInt16LE(0), 0);
  assert.equal(ico.readUInt16LE(2), 1);
  const count = ico.readUInt16LE(4);
  assert.equal(count, 3);
  for (let i = 0; i < count; i++) {
    const entry = 6 + i * 16;
    const size = ico.readUInt32LE(entry + 8),
      offset = ico.readUInt32LE(entry + 12);
    assert.ok(offset + size <= ico.length, "embedded PNG fits within the ICO");
    const png = ico.subarray(offset, offset + size);
    assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.equal(png.readUInt32BE(16), ico[entry]);
    assert.equal(png.readUInt32BE(20), ico[entry + 1]);
    assert.equal(png[24], 8, "8-bit channels");
    assert.equal(png[25], 6, "RGBA PNG colour type required by Turbopack");
  }
});
