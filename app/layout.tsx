import type { Metadata } from "next";
import { Nunito_Sans, Inter } from "next/font/google";
import "./globals.css";
import { PageProvider } from "@/lib/page-context";
import Header from "@/components/blocks/header";
import BodyClass from "@/components/ui/body-class";
import Footer from "@/components/blocks/footer";
import { ErrorBoundary } from "@/components/ui/error-boundary";

const nunito_sans = Nunito_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Shiliki Hosting - Professional Co-Hosting & Property Management",
  description: "Maximize your property's revenue potential with +50% growth and 4.85 average guest reviews. Professional co-hosting services with data-driven automation and AI-powered management.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${nunito_sans.variable} ${inter.variable} antialiased`}>
      <body className="font-sans">
        <PageProvider>
          <BodyClass />
          <Header />
          <ErrorBoundary>{children}</ErrorBoundary>
          <Footer />
        </PageProvider>
      </body>
    </html>
  );
}
