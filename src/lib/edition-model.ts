import type { ComponentType } from "react";
import type { EntitlementProvider, PlanKey } from "./entitlement-model";

type Environment = Record<string, string | undefined>;

export type OrganizationBillingProps = {
  organizationId: string;
  plan: PlanKey;
  /** The `billing` query parameter, set when returning from checkout. */
  status?: string;
};

export type PublicFooterExtras = {
  /** One line of operator details, e.g. business name and contact. */
  operator: { name: string; registration?: string; email: string } | null;
  links: { href: string; label: string }[];
};

/**
 * Everything that differs between Ed.ie editions. Core code imports the
 * active edition from `@/edition` and never imports an edition's internals.
 */
export type Edition = {
  /** Throws when the deployment is misconfigured for this edition. */
  validateConfiguration(env: Environment): void;
  entitlementProvider(env: Environment): EntitlementProvider;
  /** Billing on /host/organization, or null when the edition has none. */
  organizationBilling: {
    Notice: ComponentType<OrganizationBillingProps>;
    Section: ComponentType<OrganizationBillingProps>;
  } | null;
  /** The body of /privacy. */
  PrivacyPolicy: ComponentType;
  /** Extra operator details and links for the public footer, or null. */
  publicFooter(): PublicFooterExtras | null;
  /** Extra help article folders (relative to the project root) to show. */
  extraHelpDirectories(): string[];
};
