import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { LenisProvider } from "@/components/providers/LenisProvider";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-dm-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Star Press Works — Precision Gaskets & Press Parts Since 1991",
  description:
    "Star Press Works is a leading manufacturer of Metallic, Rubber & Non-Asbestos Gaskets, Foam Packing solutions, and Press Parts for Automobile & Industrial applications. ISO 9001:2008 certified. Based in Pune, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerifDisplay.variable}`}
    >
      <body className="bg-white text-[#111111] font-sans antialiased">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
