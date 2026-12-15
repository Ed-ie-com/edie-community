import "server-only";

import { edition } from "../edition";
import type { EntitlementProvider } from "./entitlement-model";

export { CommunityEntitlementProvider } from "./community-entitlements";
export { EntitlementLimitError, assertCapacity } from "./entitlement-model";
export type { EntitlementProvider, Entitlements, LimitKey, PlanKey } from "./entitlement-model";

type Environment = Record<string, string | undefined>;

/** Throws when the deployment is misconfigured for this edition. */
export function validateEntitlementConfiguration(env: Environment = process.env) {
  edition.validateConfiguration(env);
}

export function entitlementProvider(
  env: Environment = process.env,
): EntitlementProvider {
  return edition.entitlementProvider(env);
}

export async function entitlementsForOrganization(organizationId: string) {
  return entitlementProvider().forOrganization(organizationId);
}
