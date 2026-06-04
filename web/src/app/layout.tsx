import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StructuredData } from "@/components/seo/StructuredData";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  ...createPageMetadata({
    description: site.description,
    path: "/",
  }),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <StructuredData />
        <SiteHeader />
        <main className="flex-1 pb-[4.75rem] lg:pb-0">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
