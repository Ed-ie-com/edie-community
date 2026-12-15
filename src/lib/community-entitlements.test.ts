import { describe, expect, it } from "vitest";
import { CommunityEntitlementProvider, validateCommunityConfiguration } from "./community-entitlements";

describe("community entitlements", () => {
  it("gives Community unlimited quotas", async () => {
    await expect(new CommunityEntitlementProvider().forOrganization("org-1")).resolves.toEqual({
      plan: "community",
      limits: { concurrentParticipants: null, ownedSpaces: null, teacherSeats: null },
    });
  });

  it("needs no deployment mode but refuses hosted-service modes", () => {
    expect(() => validateCommunityConfiguration({ NODE_ENV: "production" })).not.toThrow();
    expect(() => validateCommunityConfiguration({ EDIE_DEPLOYMENT_MODE: " Community " })).not.toThrow();
    expect(() => validateCommunityConfiguration({ EDIE_DEPLOYMENT_MODE: "cloud" }))
      .toThrow("not available in Ed.ie Community");
  });
});
