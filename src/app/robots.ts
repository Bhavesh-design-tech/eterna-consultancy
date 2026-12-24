import type { MetadataRoute } from "next";

// Required by output: "export" — robots.txt is generated at build time
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
