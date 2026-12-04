import type { Metadata, Viewport } from "next";
import { Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const notoSans = Noto_Sans_SC({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const notoSerif = Noto_Serif_SC({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["600", "900"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shiwen-website.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "诗文 - 简洁轻量的古诗文阅读应用",
    template: "%s | 诗文",
  },
  description:
    "诗文是一款简洁轻量的古诗文阅读应用，支持 Android 5.0 及以上。诗文、章句、典籍一应俱全，横竖排版、AI 赏析、诗笺锁屏、古风海报，免费开源。",
  keywords: [
    "诗文",
    "古诗文",
    "古诗词",
    "诗经",
    "楚辞",
    "论语",
    "四书五经",
    "Android",
    "阅读应用",
    "开源",
  ],
  authors: [{ name: "longli928" }],
  creator: "longli928",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: siteUrl,
    siteName: "诗文",
    title: "诗文 - 简洁轻量的古诗文阅读应用",
    description:
      "不变的只有星辰大海，诗和远方。诗文、章句、典籍一应俱全，横竖排版、AI 赏析、诗笺锁屏、古风海报，免费开源。",
    images: [
      {
        url: "/app-icon.png",
        width: 256,
        height: 256,
        alt: "诗文应用图标",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "诗文 - 简洁轻量的古诗文阅读应用",
    description:
      "不变的只有星辰大海，诗和远方。诗文、章句、典籍一应俱全，免费开源。",
    images: ["/app-icon.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/app-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf6ee",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "诗文",
  alternateName: "ShiWen",
  applicationCategory: "BookApplication",
  operatingSystem: "Android 5.0 及以上",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  softwareVersion: "1.1.3",
  description:
    "诗文是一款简洁轻量的古诗文阅读应用。软件版本以 GitHub 最新 Release 为准，当前正式版为 v1.1.3。",
  author: { "@type": "Person", name: "longli928" },
  license: "https://github.com/longli928/ShiWen/blob/main/LICENSE",
  downloadUrl: "https://github.com/longli928/ShiWen/releases",
  isAccessibleForFree: true,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-CN"
      className={`${notoSans.variable} ${notoSerif.variable} h-full`}
    >
      <body className="paper-texture flex min-h-full flex-col bg-paper font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
