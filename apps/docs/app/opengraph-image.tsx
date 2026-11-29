import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Frontend Recipes — a UI library you install by copy and paste";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read once at module scope and never per request: the card has no request
// input, so it is prerendered to a single PNG during the build.
// turbopackIgnore: a static asset in public/, not a module to bundle.
const banner = await readFile(
  path.join(/*turbopackIgnore: true*/ process.cwd(), "public/banner.svg"),
  "utf8",
);
const bannerSrc = `data:image/svg+xml;base64,${Buffer.from(banner).toString("base64")}`;

export default function Image(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // The banner is drawn on white, so the card around it is white too.
          background: "#ffffff",
        }}
      >
        <img src={bannerSrc} width={1000} height={225} />
      </div>
    ),
    size,
  );
}
