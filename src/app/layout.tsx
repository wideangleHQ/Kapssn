import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { EnquiryProvider } from "@/lib/enquiry-store";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "@/styles/globals.css";

const montserrat = localFont({
  src: [
    { path: "../assets/fonts/montserrat/Montserrat-Regular.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/montserrat/Montserrat-Medium.ttf", weight: "500", style: "normal" },
    { path: "../assets/fonts/montserrat/Montserrat-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../assets/fonts/montserrat/Montserrat-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

const productSans = localFont({
  src: [
    { path: "../assets/fonts/google-sans-webfont/ProductSans-Light.woff", weight: "300", style: "normal" },
    { path: "../assets/fonts/google-sans-webfont/ProductSans-Regular.woff", weight: "400", style: "normal" },
    { path: "../assets/fonts/google-sans-webfont/ProductSans-Italic.woff", weight: "400", style: "italic" },
    { path: "../assets/fonts/google-sans-webfont/ProductSans-Medium.woff", weight: "500", style: "normal" },
    { path: "../assets/fonts/google-sans-webfont/ProductSans-Bold.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-product-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#203f80",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${productSans.variable}`}>
      <body className="min-h-dvh">
        <EnquiryProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:px-3 focus:py-2 focus:rounded">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </EnquiryProvider>
      </body>
    </html>
  );
}
