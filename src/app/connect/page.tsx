import type { Metadata } from "next";
import { ConnectForm } from "@/components/ConnectForm";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Kết nối KIYODEV",
  description:
    "Trao đổi trực tiếp với đội ngũ kỹ thuật lõi KIYODEV về hợp tác chiến lược, R&D và tuyển dụng kỹ sư.",
};

export default function ConnectPage() {
  return (
    <SiteShell>
      <div className="bg-[#f5f5f7] py-20 sm:py-28">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#1d1d1f] sm:text-6xl">
              Kết nối với KIYODEV.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#6e6e73] sm:text-lg">
              Hợp tác công nghệ chiến lược, nghiên cứu R&amp;D hoặc gia nhập đội ngũ kỹ sư lõi.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-[#0066cc]">
              <a href="mailto:contact@kiyodev.com" className="hover:underline">
                contact@kiyodev.com
              </a>
              <a
                href="https://github.com/kiyogo"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                github.com/kiyogo
              </a>
            </div>
          </div>

          <div className="mt-12">
            <ConnectForm />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
