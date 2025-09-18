import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import AnimatedPolkaDotBackground from "@/components/AnimatedPolkaDotBackground";
import Footer from "@/components/Footer";
import MouseFollower from "@/components/MouseFollower";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Strategen - Data-Driven Digital Solutions | StrateGen.in",
  description: "Transform your business with strategic web development, competitor analysis, and automation solutions. Get your free strategy session today at StrateGen.in",
  keywords: "web development, competitor analysis, business automation, digital strategy, market research, StrateGen India",
  authors: [{ name: "Abhishek Kumar", url: "https://strategen.in" }],
  creator: "Abhishek Kumar",
  publisher: "StrateGen",
  metadataBase: new URL("https://strategen.in"),
  alternates: {
    canonical: "https://strategen.in",
  },
  openGraph: {
    title: "Strategen - Data-Driven Digital Solutions",
    description: "Transform your business with strategic web development, competitor analysis, and automation solutions.",
    url: "https://strategen.in",
    siteName: "StrateGen",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Strategen - Data-Driven Digital Solutions",
    description: "Transform your business with strategic web development, competitor analysis, and automation solutions.",
    creator: "@strategen_in",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <MouseFollower />
        <AnimatedPolkaDotBackground />
        <Navigation />
        <main className="pt-28 md:pt-36 min-h-screen relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
