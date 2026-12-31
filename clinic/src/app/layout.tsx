import type { Metadata, Viewport } from "next";
import { Baloo_2, Mukta } from "next/font/google";
import { clinic } from "@/data/clinic";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const baloo = Baloo_2({ subsets: ["latin"], variable: "--font-baloo" });
const mukta = Mukta({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mukta",
});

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

export const viewport: Viewport = { themeColor: "#f7bfba" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${baloo.variable} ${mukta.variable}`}>
      <body className="bg-enamel text-lg text-beet antialiased">{children}</body>
    </html>
  );
}
