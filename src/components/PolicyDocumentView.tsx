import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MessageSquareText, Phone } from "lucide-react";
import { KIYOVN_COMPANY_INFO, type PolicyDocument } from "@/lib/legal-policies";

function renderRichText(text: string): React.ReactNode {
  const tokenRe = /(https:\/\/[^\s),.;]+|contact@kiyovn\.com|0369575506)/g;
  const parts = text.split(tokenRe);
  return parts.map((part, idx) => {
    if (part.startsWith("https://kiyodev.com/")) {
      const localPath = part.replace("https://kiyodev.com", "") || "/";
      return (
        <Link
          key={idx}
          href={localPath}
          className="font-medium text-[#0066cc] underline underline-offset-2 hover:text-[#004c99]"
        >
          {part}
        </Link>
      );
    }
    if (part.startsWith("https://")) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#0066cc] underline underline-offset-2 hover:text-[#004c99]"
        >
          {part}
        </a>
      );
    }
    if (part === "contact@kiyovn.com") {
      return (
        <a
          key={idx}
          href="mailto:contact@kiyovn.com"
          className="font-medium text-[#0066cc] underline underline-offset-2"
        >
          contact@kiyovn.com
        </a>
      );
    }
    if (part === "0369575506") {
      return (
        <a
          key={idx}
          href="tel:0369575506"
          className="font-medium text-[#0066cc] underline underline-offset-2"
        >
          0369575506
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function PolicyDocumentView({ doc }: { doc: PolicyDocument }) {
  return (
    <div className="bg-[#f5f5f7] py-12 sm:py-16">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <div className="mb-6">
          <Link
            href="/policies"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Tất cả chính sách &amp; thông tin pháp lý</span>
          </Link>
        </div>

        <article className="rounded-md border border-black/[0.08] bg-white p-6 shadow-sm sm:p-10">
          <header className="border-b border-black/[0.08] pb-6">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0066cc]">
              {KIYOVN_COMPANY_INFO.platformDomain} · Ban hành theo Nghị định 248/2026/NĐ-CP
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#1d1d1f] sm:text-3xl">
              {doc.title}
            </h1>

            <div className="mt-5 grid gap-1.5 rounded-md border border-black/[0.08] bg-[#fbfbfd] p-4 text-[13px] text-[#424245] sm:grid-cols-2">
              <div className="font-semibold text-[#1d1d1f] sm:col-span-2">
                {KIYOVN_COMPANY_INFO.name}
              </div>
              <div>
                <span className="font-medium text-[#1d1d1f]">MST / GCN ĐKKD:</span>{" "}
                <span className="font-mono">{KIYOVN_COMPANY_INFO.taxCode}</span>
              </div>
              <div>
                <span className="font-medium text-[#1d1d1f]">Đại diện pháp luật:</span>{" "}
                {KIYOVN_COMPANY_INFO.legalRep}
              </div>
              <div>
                <span className="font-medium text-[#1d1d1f]">Đăng ký lần đầu:</span>{" "}
                {KIYOVN_COMPANY_INFO.firstIssuedDate} (thay đổi lần 1:{" "}
                {KIYOVN_COMPANY_INFO.firstAmendmentDate})
              </div>
              <div>
                <span className="font-medium text-[#1d1d1f]">Nền tảng:</span>{" "}
                {KIYOVN_COMPANY_INFO.websiteUrl}
              </div>
              <div className="sm:col-span-2">
                <span className="font-medium text-[#1d1d1f]">Nơi cấp:</span>{" "}
                {KIYOVN_COMPANY_INFO.issuer}
              </div>
              <div className="sm:col-span-2">
                <span className="font-medium text-[#1d1d1f]">Trụ sở chính:</span>{" "}
                {KIYOVN_COMPANY_INFO.address}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#424245]">
              <strong className="text-[#1d1d1f]">Căn cứ ban hành:</strong> {doc.legalBasis}
            </p>
          </header>

          <div className="mt-8 space-y-7">
            {doc.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2.5">
                <h2 className="text-lg font-semibold tracking-tight text-[#1d1d1f]">
                  {sec.heading}
                </h2>
                {sec.paragraphs?.map((para, i) => (
                  <p key={i} className="text-[14.5px] leading-relaxed text-[#3a3a3c]">
                    {renderRichText(para)}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed text-[#3a3a3c]">
                    {sec.bullets.map((b, j) => (
                      <li key={j}>{renderRichText(b)}</li>
                    ))}
                  </ul>
                )}
                {sec.afterParagraphs?.map((para, k) => (
                  <p key={k} className="text-[14.5px] leading-relaxed text-[#3a3a3c]">
                    {renderRichText(para)}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <footer className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-black/[0.08] pt-6 text-sm text-[#424245]">
            <a
              href={`tel:${KIYOVN_COMPANY_INFO.phone}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#1d1d1f] hover:text-[#0066cc]"
            >
              <Phone className="h-4 w-4 text-[#0066cc]" />
              <span>Hotline: {KIYOVN_COMPANY_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${KIYOVN_COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#1d1d1f] hover:text-[#0066cc]"
            >
              <Mail className="h-4 w-4 text-[#0066cc]" />
              <span>{KIYOVN_COMPANY_INFO.email}</span>
            </a>
            <a
              href={KIYOVN_COMPANY_INFO.chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#0066cc] hover:underline"
            >
              <MessageSquareText className="h-4 w-4" />
              <span>Hỗ trợ trực tuyến 24/7: {KIYOVN_COMPANY_INFO.chatUrl}</span>
            </a>
          </footer>
        </article>
      </div>
    </div>
  );
}
