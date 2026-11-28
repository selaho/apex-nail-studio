import type { TenantBrand } from "@/lib/tenant-types";
import { apexTenant } from "@/tenants/apex";
import { baNailsTenant } from "@/tenants/ba-nails";
import { laBelleBuckheadTenant } from "@/tenants/la-belle-buckhead";
import { nailShadowBuckheadTenant } from "@/tenants/nail-shadow-buckhead";
import { theNailBarBuckheadTenant } from "@/tenants/the-nail-bar-buckhead";

export const TENANTS: Record<string, TenantBrand> = {
  apex: apexTenant,
  "the-nail-bar-buckhead": theNailBarBuckheadTenant,
  "la-belle-buckhead": laBelleBuckheadTenant,
  "ba-nails": baNailsTenant,
  "nail-shadow-buckhead": nailShadowBuckheadTenant,
};

/** Demo salons shown on the hub (lead with live prospect brands). */
export const DEMO_TENANT_IDS = [
  "nail-shadow-buckhead",
  "ba-nails",
  "la-belle-buckhead",
  "the-nail-bar-buckhead",
  "apex",
] as const;

export const DEFAULT_TENANT_ID = "nail-shadow-buckhead";

export function resolveTenantId(raw?: string | null): string {
  const id = (raw || DEFAULT_TENANT_ID).trim().toLowerCase();
  return TENANTS[id] ? id : DEFAULT_TENANT_ID;
}

export function getTenant(raw?: string | null): TenantBrand {
  return TENANTS[resolveTenantId(raw)];
}

export function getDemoTenants(): TenantBrand[] {
  return DEMO_TENANT_IDS.map((id) => TENANTS[id]);
}
