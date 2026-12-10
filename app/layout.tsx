import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import logo from "@/public/logo.png";
import "./globals.css";

const pretendard = localFont({
  src: [
    {
      path: "./fonts/Pretendard-Regular.subset.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Pretendard-SemiBold.subset.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/Pretendard-Bold.subset.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Pretendard-ExtraBold.subset.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-pretendard",
  display: "swap",
});

const ssurround = localFont({
  src: "./fonts/Cafe24Ssurround.subset.woff2",
  weight: "700",
  variable: "--font-ssurround",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.newbeez.kr"),
  title: {
    default: "Newbeez - 입문의 정석",
    template: "%s | Newbeez",
  },
  description:
    "뭘 골라야 할지 막막한 뉴비를 위한 맞춤형 가이드! 나에게 딱 맞는 완벽한 첫 시작을 찾아보세요",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${ssurround.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col break-keep">
        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col">
          <header className="flex h-14 items-center justify-center bg-white">
            <Image src={logo} alt="newbeez" className="h-8 w-auto" />
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
