import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kiyodev.com"),
  title: {
    default: "KIYODEV | Khối Kỹ thuật Phần mềm & R&D Hệ thống lõi",
    template: "%s | KIYODEV",
  },
  description:
    "KIYODEV là khối kỹ thuật phần mềm và phòng R&D đứng sau hệ sinh thái KIYO, trực tiếp thiết kế kiến trúc và vận hành từ driver GPU Rust, hạ tầng bảo mật biên đến thanh toán VietQR, thương mại số và nền tảng đám mây.",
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
  ],
  authors: [{ name: "KIYODEV Engineering", url: "https://kiyodev.com" }],
  creator: "KIYODEV",
  icons: {
    icon: [{ url: "/brand/kiyodev-mark.png", type: "image/png", sizes: "600x600" }],
    apple: [{ url: "/brand/kiyodev-mark.png" }],
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://kiyodev.com",
    siteName: "KIYODEV",
    title: "KIYODEV | Khối Kỹ thuật Phần mềm & R&D Hệ thống lõi",
    description:
      "Tận tâm trong từng dòng code. Kiến tạo và vận hành hệ sinh thái sản phẩm công nghệ KIYO từ tầng phần cứng đến giao diện.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KIYODEV | Khối Kỹ thuật Phần mềm & R&D Hệ thống lõi",
    description:
      "Tận tâm trong từng dòng code. Kiến tạo và vận hành hệ sinh thái sản phẩm công nghệ KIYO.",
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
    "Khối Kỹ thuật Phần mềm và Phòng Nghiên cứu Hệ thống lõi của Hệ sinh thái KIYO.",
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
      className={`${beVietnamPro.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#0e1116] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
