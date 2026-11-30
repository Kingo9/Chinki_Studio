import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const serif = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "500", "600"], style: ["normal", "italic"] });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Chinki Studio | Little Things, Lovely Details",
  description: "Discover pretty little accessories at Chinki Studio — hijab pins, phone charms, bag charms and more. Made to make your everyday feel special.",
  metadataBase: new URL("https://chinki.studio"),
  openGraph: { title: "Chinki Studio ♡", description: "Little things. Lovely details.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${serif.variable} ${sans.className}`}><AnnouncementBar/><Navbar/>{children}<Footer/></body></html>;
}
