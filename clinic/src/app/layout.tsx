import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { clinic } from "@/data/clinic";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const title = `Dentist in Kothrud, Pune | ${clinic.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: clinic.description,
  alternates: { canonical: "/" },
  // The Open Graph image is added by opengraph-image.tsx.
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: clinic.name,
    title,
    description: clinic.description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={figtree.variable}
    >
      <body className="bg-enamel text-lg text-deep antialiased">
        {children}
      </body>
    </html>
  );
}
