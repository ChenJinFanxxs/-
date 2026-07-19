import type { Metadata } from "next";
import "./globals.css";
import "./v2.css";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const absoluteAsset = (name: string) => `${siteUrl}/${name.replace(/^\//, "")}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: "小丑鱼｜孙傲阳的成长、项目与生活记录",
    template: "%s｜小丑鱼",
  },
  description:
    "小丑鱼 / 孙傲阳的个人主页：记录从十八岁到十九岁的成长、项目实践、阅读、运动与真实生活。",
  keywords: ["小丑鱼", "孙傲阳", "Cyrus", "个人主页", "青年成长", "神舟项目"],
  authors: [{ name: "孙傲阳" }],
  alternates: {
    canonical: `${siteUrl}/`,
  },
  icons: {
    icon: absoluteAsset("icon.png"),
    apple: absoluteAsset("apple-touch-icon.png"),
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    locale: "zh_CN",
    title: "小丑鱼｜我已在路上",
    description: "一个年轻人的成长、项目与生活记录。",
    images: [{ url: absoluteAsset("og.png"), width: 1728, height: 908, alt: "小丑鱼成长记录分享封面" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "小丑鱼｜我已在路上",
    description: "一个年轻人的成长、项目与生活记录。",
    images: [absoluteAsset("og.png")],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}