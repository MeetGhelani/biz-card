import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import contactData from "@/data/contactData";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://aureliagems.com"),
  title: contactData.openGraph.title,
  description: contactData.openGraph.description,
  openGraph: {
    title: contactData.openGraph.title,
    description: contactData.openGraph.description,
    images: [
      {
        url: contactData.openGraph.image,
        width: 1200,
        height: 630,
        alt: contactData.openGraph.title,
      },
    ],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: contactData.openGraph.title,
    description: contactData.openGraph.description,
    images: [contactData.openGraph.image],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
