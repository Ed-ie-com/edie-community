import type { EntitlementProvider, Entitlements } from "./entitlement-model";

type Environment = Record<string, string | undefined>;

/** Community deployments have no app-level quotas. */
export class CommunityEntitlementProvider implements EntitlementProvider {
  async forOrganization(organizationId: string): Promise<Entitlements> {
    void organizationId;
    return {
      plan: "community",
      limits: {
        concurrentParticipants: null,
        ownedSpaces: null,
        teacherSeats: null,
      },
    };
  }
}

/**
 * Community needs no deployment configuration. EDIE_DEPLOYMENT_MODE may be
 * unset or "community"; any other value is refused, so a deployment does not
 * believe it enforces hosted-service quotas that this edition does not have.
 */
export function validateCommunityConfiguration(env: Environment = process.env) {
  const requested = env.EDIE_DEPLOYMENT_MODE?.trim().toLowerCase();
  if (!requested || requested === "community") return;
  throw new Error(
    `EDIE_DEPLOYMENT_MODE=${requested} is not available in Ed.ie Community. Set it to community or leave it unset.`,
  );
}
