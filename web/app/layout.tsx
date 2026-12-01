import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Big_Shoulders, Tiro_Devanagari_Hindi } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = Big_Shoulders({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--font-display" });
const body = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-body" });
const deva = Tiro_Devanagari_Hindi({ subsets: ["devanagari", "latin"], weight: "400", variable: "--font-deva" });

// Icons and share images come from the file conventions in this folder
// (favicon.ico, icon.svg, apple-icon.png, opengraph-image.png, twitter-image.png).
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["tiffin", "dabba", "dabbawala", "lunch delivery", "delivery time", "ETA", "Bhopal", "tiffin relay"],
  authors: [{ name: "Group G220" }],
  category: "food delivery",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: site.background,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${deva.variable}`}>
      <body>{children}</body>
    </html>
  );
}
