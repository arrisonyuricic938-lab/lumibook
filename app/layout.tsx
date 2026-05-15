import "./globals.css";

export const metadata = {
  title: "LumiBook - AI 情侣画册礼物工具",
  description: "用 AI 帮情侣整理照片、生成文案、排版成册，并导出为可打印 PDF。"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
