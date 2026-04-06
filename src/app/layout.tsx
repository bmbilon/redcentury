import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Red Century — The Original Red Sole, Restored",
  description:
    "Precision restoration for luxury red soles. Founding spots opening soon.",
  openGraph: {
    title: "Red Century — The Original Red Sole, Restored",
    description:
      "Precision restoration for luxury red soles. Founding spots opening soon.",
    url: "https://redcentury.co",
    siteName: "Red Century",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-black text-white">
        {children}
      </body>
    </html>
  );
}

