import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { DemoBanner } from "@/components/demo-banner";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { isSupabaseConfigured, SITE_CONFIG } from "@/lib/supabase/config";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "FounderRoles.in — Your entry into the startup ecosystem.",
    template: "%s | FounderRoles.in",
  },
  description:
    "Discover verified startup opportunities in Founder's Office, Chief of Staff, Growth & GTM, Strategy & Operations, Business Development, and Founding Generalist roles across India.",
  openGraph: {
    title: "FounderRoles.in — Your entry into the startup ecosystem.",
    description:
      "Startup career discovery and operator community platform for students, freshers, and early-career professionals in India.",
    url: SITE_CONFIG.url,
    siteName: "FounderRoles.in",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FounderRoles.in — Your entry into the startup ecosystem.",
    description:
      "Discover verified startup opportunities and learn from experienced operators across India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showDemoBanner = !isSupabaseConfigured();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        {showDemoBanner && <DemoBanner />}
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
