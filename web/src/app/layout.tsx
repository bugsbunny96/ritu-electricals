import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "https://rituelectricals.in"
  ),
  title: {
    default: "Ritu Electricals – Your Trusted Electrical Store in Rupnagar",
    template: "%s | Ritu Electricals",
  },
  description:
    "Shop quality electrical products – wires, switches, fans, MCBs, lights, and more. Genuine brands, best prices, fast delivery across Punjab.",
  keywords: [
    "electrical store",
    "electricals Rupnagar",
    "buy electrical products online",
    "wires cables Punjab",
    "MCB switches",
    "LED lights",
    "Ritu Electricals",
  ],
  authors: [{ name: "Ritu Electricals", url: "https://rituelectricals.in" }],
  creator: "Ritu Electricals",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://rituelectricals.in",
    siteName: "Ritu Electricals",
    title: "Ritu Electricals – Your Trusted Electrical Store",
    description:
      "Quality electrical products at the best prices. Fast delivery across Punjab.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ritu Electricals",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ritu Electricals",
    description: "Quality electrical products at the best prices.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#f97316",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
