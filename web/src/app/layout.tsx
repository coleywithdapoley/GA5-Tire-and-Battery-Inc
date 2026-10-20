import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { EngravedLogoBackdrop } from "@/components/layout/EngravedLogoBackdrop";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StructuredData } from "@/components/seo/StructuredData";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import "./globals.css";

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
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
    <html lang="en" className={`${body.variable} ${display.variable} h-full`}>
      <body className="relative flex min-h-full flex-col antialiased">
        <StructuredData />
        <EngravedLogoBackdrop />
        <div className="relative z-10 flex min-h-full flex-1 flex-col">
          <SiteHeader />
          <main className="flex-1 pb-[4.5rem] lg:pb-0">{children}</main>
          <SiteFooter />
          <MobileActionBar />
        </div>
      </body>
    </html>
  );
}
