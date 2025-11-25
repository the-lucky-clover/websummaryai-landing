import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Summary AI - Instant AI-Powered Web Summaries",
  description: "Instantly summarize any webpage with AI. Privacy-first, lightning-fast, zero tracking. Available for Safari, Chrome, and Firefox.",
  keywords: ["AI", "web summarizer", "Safari extension", "privacy", "summarize webpage", "ChatGPT"],
  authors: [{ name: "Web Summary AI" }],
  openGraph: {
    title: "Web Summary AI - Instant AI-Powered Web Summaries",
    description: "Instantly summarize any webpage with AI. Privacy-first, lightning-fast, zero tracking.",
    type: "website",
    url: "https://websummaryai.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Summary AI",
    description: "Instantly summarize any webpage with AI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
