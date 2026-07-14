import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bari | Powering India's EV Future",
  description:
    "Find nearby EV charging stations, charge seamlessly, and empower every property owner to become a charging host on India's decentralized EV charging network.",
  keywords: [
    "Bari EV",
    "EV charging India",
    "EV charging host",
    "Electric Vehicle charging network",
    "Razorpay EV payment",
    "Find EV chargers India",
    "Passive income charging station",
  ],
  authors: [{ name: "Bari Tech" }],
  icons: {
    icon: "/bari-logo-transparent.png",
    apple: "/bari-logo-transparent.png",
  },
  openGraph: {
    title: "Bari | Powering India's EV Future",
    description:
      "Find nearby EV charging stations, charge seamlessly, and empower every property owner to become a charging host on India's decentralized EV charging network.",
    url: "https://bari.in",
    siteName: "Bari EV",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-neon-green/30 selection:text-white">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
