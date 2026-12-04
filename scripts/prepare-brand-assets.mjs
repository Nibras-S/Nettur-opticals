import { readFile, writeFile, mkdir } from "node:fs/promises";
import sharp from "sharp";
import { createElement as h } from "react";
import og from "next/og.js";
const { ImageResponse } = og;
await Promise.all(
  ["public/branding", "public/og"].map((p) => mkdir(p, { recursive: true })),
);
const original = await readFile("public/branding/logo-original.png");
// Keep the supplied artwork intact: trim surrounding whitespace, retain original colours.
const logo = await sharp(original)
  .trim({ background: "#ffffff", threshold: 10 })
  .extend({ top: 3, bottom: 3, left: 3, right: 3, background: "#ffffff" })
  .png()
  .toBuffer();
await writeFile("public/branding/nettur-logo.png", logo);
const logoSize = await sharp(logo).metadata();
const mark = await sharp(original)
  .extract({ left: 59, top: 182, width: 98, height: 84 })
  .png()
  .toBuffer();
const icon = await sharp(mark)
  .resize(400, 350, { fit: "contain", background: "#ffffff" })
  .extend({ top: 81, bottom: 81, left: 56, right: 56, background: "#ffffff" })
  .png()
  .toBuffer();
await writeFile("public/branding/nettur-symbol.png", icon);
await writeFile(
  "app/icon.png",
  await sharp(icon).resize(512, 512).png().toBuffer(),
);
await writeFile(
  "app/apple-icon.png",
  await sharp(icon).resize(180, 180).png().toBuffer(),
);
await writeFile(
  "public/branding/favicon-32.png",
  await sharp(icon).resize(32, 32).png().toBuffer(),
);
const sizes = [16, 32, 48];
const pngs = await Promise.all(
  // Turbopack's ICO decoder requires embedded PNGs to use RGBA (colour type 6).
  sizes.map((size) =>
    sharp(icon)
      .resize(size, size)
      .ensureAlpha()
      .png({ palette: false })
      .toBuffer(),
  ),
);
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const at = 6 + i * 16;
  header[at] = size;
  header[at + 1] = size;
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(pngs[i].length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += pngs[i].length;
});
await writeFile("app/favicon.ico", Buffer.concat([header, ...pngs]));
const fonts = await Promise.all(
  ["regular", "semibold"].map(async (weight) => ({
    name: "Poppins",
    data: await readFile(`public/fonts/poppins-${weight}.ttf`),
    weight: weight === "regular" ? 400 : 600,
    style: "normal",
  })),
);
const photo = await sharp("public/images/hero.webp")
  .resize(440, 630, { fit: "cover", position: "centre" })
  .png()
  .toBuffer();
const element = h(
  "div",
  {
    style: {
      display: "flex",
      width: "100%",
      height: "100%",
      background: "#ffffff",
      fontFamily: "Poppins",
      position: "relative",
    },
  },
  h(
    "div",
    {
      style: {
        position: "absolute",
        left: 760,
        top: 0,
        width: 440,
        height: 630,
        display: "flex",
        overflow: "hidden",
      },
    },
    h("img", {
      src: `data:image/png;base64,${photo.toString("base64")}`,
      width: 440,
      height: 630,
      style: { objectFit: "cover", objectPosition: "center" },
    }),
  ),
  h(
    "div",
    {
      style: {
        position: "absolute",
        left: 0,
        top: 0,
        width: 760,
        height: 630,
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
        padding: "55px 60px",
      },
    },
    h("img", {
      src: `data:image/png;base64,${logo.toString("base64")}`,
      width: 300,
      height: Math.round((300 * logoSize.height) / logoSize.width),
    }),
    h(
      "div",
      {
        style: {
          display: "flex",
          fontSize: 15,
          letterSpacing: "3px",
          color: "#8f7256",
          marginTop: 47,
        },
      },
      "A CLEARER POINT OF VIEW",
    ),
    h(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          color: "#182c3a",
          fontWeight: 600,
          fontSize: 64,
          letterSpacing: "-3px",
          lineHeight: 1.13,
          marginTop: 20,
        },
      },
      h("span", null, "We Make"),
      h("span", null, "Better Visions."),
    ),
    h(
      "div",
      {
        style: {
          display: "flex",
          fontSize: 21,
          color: "#5f6e76",
          marginTop: 27,
        },
      },
      "Eyewear & personal optical guidance.",
    ),
    h(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          marginTop: "auto",
          borderTop: "1px solid #e8e5de",
          paddingTop: 22,
          gap: 7,
        },
      },
      h(
        "span",
        { style: { fontSize: 15, letterSpacing: "2px", color: "#182c3a" } },
        "THALASSERY, KERALA",
      ),
      h(
        "span",
        { style: { fontSize: 16, color: "#8f7256" } },
        "netturopticals.com",
      ),
    ),
  ),
  h("div", {
    style: {
      position: "absolute",
      bottom: 0,
      left: 0,
      width: 1200,
      height: 6,
      background: "#95775a",
      display: "flex",
    },
  }),
);
const response = new ImageResponse(element, {
  width: 1200,
  height: 630,
  fonts,
});
await writeFile(
  "public/og/nettur-opticals.png",
  Buffer.from(await response.arrayBuffer()),
);
console.log(
  "Prepared original-colour PNG logo, symbol, browser icons and 1200×630 sharing card.",
);
console.log(`Logo dimensions: ${logoSize.width}×${logoSize.height}`);
