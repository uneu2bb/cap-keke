import { gunzipSync } from "zlib";
import { MENU_HTML_GZ_B64 } from "@/lib/menu-html-data";

export const runtime = "nodejs";
export const dynamic = "force-static";

export function GET() {
  const html = gunzipSync(Buffer.from(MENU_HTML_GZ_B64, "base64")).toString("utf8");
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=60",
    },
  });
}
