import { SITE_URL } from "../_lib/site";

export const dynamic = "force-static";

export function GET() {
  const robots = [
    "User-agent: *",
    "Allow: /",
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "#DaumWebMasterTool:1c0ca4e4995383be593f270df0b3ed497a3e21933dd552c3fd14cbddddd89f63:4uCzzLUqxujtcV2gmf/uxw==",
    "",
  ].join("\n");

  return new Response(robots, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
