import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://kaithenzen.com'),
  title: "KaiThenZen | Mindful Brand Consultancy",
  description: "Welcome to Kai then Zen— a mindful, strategic branding studio inspired by balance and continuous growth. We create authentic brand identities through strategic development and coaching.",
  keywords: ["brand consultancy", "strategic branding", "brand development", "brand coaching", "mindful branding", "kaizen", "brand strategy"],
  authors: [{ name: "KaiThenZen Studio" }],
  creator: "KaiThenZen Studio",
  publisher: "KaiThenZen Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kaithenzen.com",
    siteName: "KaiThenZen",
    title: "KaiThenZen | Mindful Brand Consultancy",
    description: "Transform your vision with KaiThenZen, a mindful strategic branding studio inspired by balance and continuous growth. We craft authentic brand identities through strategic development and coaching.",
    images: [
      {
        url: "https://kaithenzen.netlify.app/logo_beige.png",
        width: 800,
        height: 800,
        alt: "KaiThenZen Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KaiThenZen | Mindful Brand Consultancy",
    description: "Transform your vision with KaiThenZen, a mindful strategic branding studio inspired by balance and continuous growth.",
    images: ["https://kaithenzen.netlify.app/logo_beige.png"],
    creator: "@kaithenzen",
    site: "@kaithenzen",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  viewport: {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
  },
  themeColor: "#faf2ed",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#faf2ed" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <link rel="stylesheet" href="https://use.typekit.net/[your-kit-code].css" />
        <link rel="stylesheet" href="https://use.typekit.net/[your-kit-code].css" />
      </head>
      <body className="antialiased bg-background text-primary font-rasputin">
        {children}
      </body>
    </html>
  );
}
