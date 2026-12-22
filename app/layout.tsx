import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bakh = localFont({
  src: [
    {
      path: "./fonts/YekanBakhFaNum-VF.woff",
    },
  ],
});
export const metadata: Metadata = {
  title: "مدگارد | پنل پزشک",
  description: "داشبورد مدیریت مطب و مراقبت از بیماران",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${bakh.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
