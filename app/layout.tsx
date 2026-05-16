import type { Metadata } from "next";
// @ts-ignore
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhola Mahto — Full Stack Developer",
  description: "Full Stack Developer based in Mumbai, Maharashtra. Specialized in React, Next.js, Node.js, and scalable system architecture. 2+ years of production experience.",
  keywords: ["Full Stack Developer", "React Developer", "Next.js", "Node.js", "Mumbai", "Bhola Mahto", "Frontend", "Backend"],
  authors: [{ name: "Bhola Mahto" }],
  openGraph: {
    title: "Bhola Mahto — Full Stack Developer",
    description: "Full Stack Developer building scalable systems from Mumbai.",
    url: "https://bholamahto.dev",
    siteName: "Bhola Mahto Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhola Mahto — Full Stack Developer",
    description: "Full Stack Developer building scalable systems from Mumbai.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Bhola Mahto",
              "jobTitle": "Full Stack Developer",
              "email": "bholamahto255@gmail.com",
              "telephone": "9326272432",
              "address": { "@type": "PostalAddress", "addressLocality": "Mumbai", "addressRegion": "Maharashtra", "addressCountry": "IN" },
              "url": "https://bholamahto.dev",
              "sameAs": ["https://github.com/mahtobhola431", "https://linkedin.com/in/bhola-mahto-39172a192"],
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
