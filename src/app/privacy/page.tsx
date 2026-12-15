import type { Metadata } from "next";
import { edition } from "@/edition";

export const metadata: Metadata = {
  title: "Privacy · Ed.ie",
};

export default function PrivacyPage() {
  return <edition.PrivacyPolicy />;
}
