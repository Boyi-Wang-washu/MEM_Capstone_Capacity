import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEM Capstone Program",
  description: "See your support savings in 60 seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

