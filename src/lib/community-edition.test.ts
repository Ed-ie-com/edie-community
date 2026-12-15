import { describe, expect, it } from "vitest";
import { CommunityEntitlementProvider } from "./community-entitlements";
import { communityEdition } from "./community-edition";

describe("community edition", () => {
  it("has no billing, operator details or extra help", () => {
    expect(communityEdition.organizationBilling).toBeNull();
    expect(communityEdition.publicFooter()).toBeNull();
    expect(communityEdition.extraHelpDirectories()).toEqual([]);
    expect(communityEdition.entitlementProvider({})).toBeInstanceOf(CommunityEntitlementProvider);
  });
});
