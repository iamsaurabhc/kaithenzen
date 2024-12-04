import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KaiThenZen | Strategic Brand Development",
  description: "Transform your vision into a powerful brand identity with KaiThenZen's strategic approach to brand development and coaching.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/[your-kit-code].css" />
        <link rel="stylesheet" href="https://use.typekit.net/[your-kit-code].css" />
      </head>
      <body className="antialiased bg-background text-primary font-futura">
        {children}
      </body>
    </html>
  );
}
