import { SITE_URL } from "../_lib/site";

export const dynamic = "force-static";

export function GET() {
  const robots = [
    "User-agent: *",
    "Allow: /",
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "#DaumWebMasterTool:eba7b759e2583cf01f600ed58fc79de0420266f9d85f13c2debf092aee921d12:4uCzzLUqxujtcV2gmf/uxw==",
    "",
  ].join("\n");

  return new Response(robots, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
