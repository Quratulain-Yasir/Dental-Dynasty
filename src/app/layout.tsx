import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import ScrollToTop from "@/components/ui/ScrollToTop";


const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dynasty Dental Solutions | Professional Dental Care",
  description:
    "Expert dental care in Faisalabad. Book your appointment today for teeth whitening, braces, implants and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={geist.className} suppressHydrationWarning >
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <ScrollToTop />
      </body>
    </html>
  );
}