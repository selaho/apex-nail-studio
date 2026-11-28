import { DEMO_TENANT_IDS, TENANTS } from "@/tenants";

export const dynamic = "force-static";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://apex-nail-studio.vercel.app"
).replace(/\/$/, "");

/** Machine-readable demo catalog for the prospecting tool (and other COTGI apps). */
export function GET() {
  /** Drop aliases that are only vertical generics (e.g. "The Nail Bar") — they false-match peers. */
  const VERTICAL_ONLY = new Set([
    "the", "and", "a", "of", "at", "in",
    "nail", "nails", "bar", "salon", "spa", "beauty", "barber", "shop",
    "studio", "hair", "lounge", "club",
  ]);
  const hasBrandToken = (alias: string) =>
    alias
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .some((w) => w.length > 1 && !VERTICAL_ONLY.has(w));

  const demos = DEMO_TENANT_IDS.map((slug) => {
    const tenant = TENANTS[slug];
    const shop = tenant.shop;
    const aliases = Array.from(
      new Set(
        [shop.shortName, shop.name, slug.replace(/-/g, " ")]
          .filter(Boolean)
          .map((s) => s.trim())
          .filter(hasBrandToken)
      )
    );
    return {
      slug,
      shop_name: shop.name,
      short_name: shop.shortName,
      address: shop.address,
      location_label: shop.locationLabel,
      google_place_id: null as string | null,
      aliases,
      demo_url: `${SITE_URL}/demo/${slug}`,
    };
  });

  return Response.json({
    vertical: "nail_salon",
    label: "Nail salons",
    base_url: SITE_URL,
    path_template: "/demo/{slug}",
    keyword_hints: [
      "nail salon",
      "nails",
      "manicure",
      "pedicure",
      "nail art",
      "gel nails",
      "acrylic",
    ],
    count: demos.length,
    demos,
    updated_at: new Date().toISOString(),
  });
}
