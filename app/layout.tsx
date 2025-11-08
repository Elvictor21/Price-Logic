import type { Metadata } from "next";
import { Inter,Space_Grotesk} from "next/font/google";

import "./globals.css"
import Navbar from "@/components/navbar";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight:['300','300','400','500','600','700' ]
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight:['300','300','400','500','600' ]
});

export const metadata: Metadata = {
  title: "PriceLogic",
  description: "Track product prices",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <main className="max-w-10xl mx-auto">
          <Navbar/>
           {children}
          </main>
       
      </body>
    </html>
  );
}
