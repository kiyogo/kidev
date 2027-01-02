import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PolicyDocumentView } from "@/components/PolicyDocumentView";
import { findPolicyBySlug } from "@/lib/legal-policies";

export const metadata: Metadata = {
  title: "Chính sách bảo mật",
  description:
    "Chính sách bảo mật thông tin theo Luật Thương mại điện tử 122/2025/QH15 và Điều 5 Nghị định 248/2026/NĐ-CP của CÔNG TY CỔ PHẦN KIYOVN tại kiyodev.com.",
};

export default function PrivacyPage() {
  const doc = findPolicyBySlug("privacy")!;
  return (
    <SiteShell>
      <PolicyDocumentView doc={doc} />
    </SiteShell>
  );
}
