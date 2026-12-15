import { CommunityPrivacyNotice } from "../components/CommunityPrivacyNotice";
import {
  CommunityEntitlementProvider,
  validateCommunityConfiguration,
} from "./community-entitlements";
import type { Edition } from "./edition-model";

export const communityEdition: Edition = {
  validateConfiguration: validateCommunityConfiguration,
  entitlementProvider: () => new CommunityEntitlementProvider(),
  organizationBilling: null,
  PrivacyPolicy: CommunityPrivacyNotice,
  publicFooter: () => null,
  extraHelpDirectories: () => [],
};
