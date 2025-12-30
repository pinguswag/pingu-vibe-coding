import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "핑구스웩의 4대 운동 강의 | 스쿼트, OHP, 벤치프레스, 데드리프트",
  description: "핑구스웩의 체계적인 4대 운동 강의. 스쿼트, 오버헤드 프레스, 벤치프레스, 데드리프트의 올바른 자세와 기술을 배우세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
