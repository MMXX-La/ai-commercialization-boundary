import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: "AI商业化边界实验室｜从模型能力到业务结果",
    description:
      "基于人脸、语音、OCR、文档分析与机器翻译的ToB AI商业化研究：大小模型如何协同，成熟业务如何继续增长。",
    openGraph: {
      title: "AI商业化边界实验室",
      description: "不是大模型替代小模型，而是谁能用最低总成本，稳定完成一个业务任务。",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1744, height: 904, alt: "AI商业化边界实验室" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "AI商业化边界实验室",
      description: "不在模型有多大，在问题消失了多少。",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
