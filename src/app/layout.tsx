import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manam Resettlement Authority | Government of Papua New Guinea",
  description: "Official website of the Manam Resettlement Authority (MaRA) - facilitating permanent, safe, and dignified resettlement for Manam Island communities displaced by volcanic eruptions.",
  keywords: "Manam Island, resettlement, Papua New Guinea, Andarum, Bogia, volcanic displacement, humanitarian, government",
  authors: [{ name: "Manam Resettlement Authority" }],
  openGraph: {
    title: "Manam Resettlement Authority",
    description: "Safe, permanent homes for Manam families",
    type: "website",
    locale: "en_PG",
  },
  robots: "index, follow",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased bg-slate-50">
        <Navigation />
        <main className="min-h-screen">
          <ClientBody>{children}</ClientBody>
        </main>
        <Footer />
      </body>
    </html>
  );
}
