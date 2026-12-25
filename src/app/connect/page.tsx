import type { Metadata } from "next";
import { ArrowUpRight, Github, Mail, MapPin, Terminal } from "lucide-react";
import { ConnectForm } from "@/components/ConnectForm";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";

export const metadata: Metadata = {
  title: "Kết nối chiến lược",
  description:
    "Kết nối trực tiếp với đội ngũ kỹ thuật lõi KIYODEV về hợp tác chiến lược, nghiên cứu R&D, tích hợp hệ sinh thái KIYO và tuyển dụng kỹ sư.",
};

export default function ConnectPage() {
  return (
    <SiteShell>
      <div className="relative bg-arch-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
              <Terminal className="h-3.5 w-3.5" />
              <span>KIYODEV // STRATEGIC CONNECT</span>
            </div>
            <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Kết nối với đội ngũ{" "}
              <span className="text-kd-gradient">kỹ thuật lõi.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              KIYODEV không nhận gia công website giá rẻ theo mẫu. Kênh này dành cho hợp tác công
              nghệ chiến lược, đồng phát triển R&amp;D, tích hợp hệ sinh thái KIYO và các kỹ sư
              xuất sắc muốn xây dựng sản phẩm lõi thực thụ.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <SpotlightCard accent="cyan" className="p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-400">
                  KÊNH LIÊN HỆ TRỰC TIẾP
                </div>
                <div className="mt-5 space-y-4 text-sm">
                  <a
                    href="mailto:contact@kiyodev.com"
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#04070f] p-4 transition hover:border-cyan-400/40"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-cyan-400" />
                      <div>
                        <div className="font-mono text-[10px] uppercase text-slate-500">
                          Email kỹ thuật
                        </div>
                        <div className="font-medium text-white">contact@kiyodev.com</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" />
                  </a>

                  <a
                    href="https://github.com/kiyogo"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#04070f] p-4 transition hover:border-cyan-400/40"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-violet-400" />
                      <div>
                        <div className="font-mono text-[10px] uppercase text-slate-500">
                          GitHub Organization
                        </div>
                        <div className="font-medium text-white">github.com/kiyogo</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" />
                  </a>

                  <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#04070f] p-4">
                    <MapPin className="h-4 w-4 text-emerald-400" />
                    <div>
                      <div className="font-mono text-[10px] uppercase text-slate-500">
                        Trụ sở kỹ thuật
                      </div>
                      <div className="font-medium text-white">TP. Hồ Chí Minh, Việt Nam</div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard accent="violet" className="p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-violet-400">
                  PHẠM VI TRAO ĐỔI PHÙ HỢP
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>Hợp tác tích hợp KiPay, Kishop, KIYO SSO hoặc hạ tầng Cloud.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                    <span>Nghiên cứu chung về Rust systems, bảo mật tầng biên, GPU &amp; AI.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-400" />
                    <span>Ứng tuyển kỹ sư Systems, Backend, Security và Design Engineer.</span>
                  </li>
                </ul>
              </SpotlightCard>
            </div>

            <div className="lg:col-span-7">
              <ConnectForm />
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
