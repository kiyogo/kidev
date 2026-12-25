import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#04060c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kiyodev.com"),
  title: {
    default: "KIYODEV — Sovereign Software Engineering & Systems R&D",
    template: "%s | KIYODEV",
  },
  description:
    "KIYODEV là khối kỹ thuật phần mềm và phòng R&D hệ thống lõi của hệ sinh thái KIYO — kiến tạo hạ tầng Rust/GPU, bảo mật tầng biên, thanh toán VietQR, thương mại số đa cổng và nền tảng doanh nghiệp vận hành thực tế.",
  keywords: [
    "KIYODEV",
    "KIYO",
    "Systems Engineering",
    "Rust",
    "Next.js",
    "KiPay",
    "Kishop",
    "KiyoMC",
    "EdgeCloud",
    "amdrive",
    "Software R&D Vietnam",
  ],
  authors: [{ name: "KIYODEV Engineering", url: "https://kiyodev.com" }],
  creator: "KIYODEV",
  icons: {
    icon: [
      { url: "/brand/kiyodev-mark.png", type: "image/png", sizes: "600x600" },
    ],
    apple: [{ url: "/brand/kiyodev-mark.png" }],
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://kiyodev.com",
    siteName: "KIYODEV",
    title: "KIYODEV — Sovereign Software Engineering & Systems R&D",
    description:
      "Tận tâm trong từng dòng code. Khối kỹ thuật lõi kiến tạo hệ sinh thái sản phẩm công nghệ KIYO từ tầng Silicon đến Giao diện.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KIYODEV — Sovereign Software Engineering & Systems R&D",
    description:
      "Tận tâm trong từng dòng code. Khối kỹ thuật lõi kiến tạo hệ sinh thái sản phẩm công nghệ KIYO.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "KIYODEV",
  url: "https://kiyodev.com",
  logo: "https://kiyodev.com/brand/kiyodev-mark.png",
  slogan: "Tận tâm trong từng dòng code",
  description:
    "Khối Kỹ thuật Phần mềm & Phòng Nghiên cứu Hệ thống lõi của Hệ sinh thái KIYO.",
  sameAs: ["https://github.com/kiyogo"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#04060c] text-slate-100 antialiased selection:bg-cyan-400/25 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
