import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PolicyDocumentView } from "@/components/PolicyDocumentView";
import { findPolicyBySlug } from "@/lib/legal-policies";

export const metadata: Metadata = {
  title: "Điều kiện hoạt động & Quyền, nghĩa vụ các bên",
  description:
    "Điều kiện hoạt động và quyền, nghĩa vụ của các bên theo Điều 4 và Điều 6 Nghị định 248/2026/NĐ-CP của CÔNG TY CỔ PHẦN KIYOVN tại kiyodev.com.",
};

export default function TermsPage() {
  const doc = findPolicyBySlug("operating-conditions")!;
  return (
    <SiteShell>
      <PolicyDocumentView doc={doc} />
    </SiteShell>
  );
}
