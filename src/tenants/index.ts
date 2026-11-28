import type { TenantBrand } from "@/lib/tenant-types";
import { apexTenant } from "@/tenants/apex";
import { theNailBarBuckheadTenant } from "@/tenants/the-nail-bar-buckhead";

export const TENANTS: Record<string, TenantBrand> = {
  apex: apexTenant,
  "the-nail-bar-buckhead": theNailBarBuckheadTenant,
};

/** Demo salons shown on the hub (lead with live prospect brands). */
export const DEMO_TENANT_IDS = ["the-nail-bar-buckhead", "apex"] as const;

export const DEFAULT_TENANT_ID = "the-nail-bar-buckhead";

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
