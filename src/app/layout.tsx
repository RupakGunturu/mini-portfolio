import type { Metadata } from "next";
import { Poppins, Rubik } from "next/font/google";
import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import { portfolioConfig } from "@/config/portfolio.config";
import Background from "@/components/Background";
import ScrollProgress from "@/components/ScrollProgress";
import dynamic from "next/dynamic";
import ConsoleEasterEgg from "@/components/easter-egg/ConsoleEasterEgg";

// OPTIMIZATION: Dynamically import heavy non-critical ToastContainer
// to remove it from the initial JS payload, improving Time to Interactive (TTI).
// ssr: false ensures Next.js skips server-side rendering for this client-only component.
const ToastContainer = dynamic(
  () => import("react-toastify").then((mod) => mod.ToastContainer),
  { ssr: false }
);

const poppins = Poppins({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-poppins",
});
const rubik = Rubik({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.seo.url),
  title: {
    default: portfolioConfig.name,
    template: `%s - ${portfolioConfig.title}`,
  },
  description: portfolioConfig.description,

  // added new keywords for seo
  keywords: portfolioConfig.seo.keywords,
  authors: portfolioConfig.seo.authors,
  creator: portfolioConfig.name,

  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolioConfig.seo.url,
    title: portfolioConfig.name,
    description: portfolioConfig.description,
    images: [`${portfolioConfig.seo.url}/og-image.png`],
    siteName: portfolioConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.name,
    description: portfolioConfig.description,
    images: [`${portfolioConfig.seo.url}/og-image.png`],
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${poppins.variable} ${rubik.variable}`}>
        <ConsoleEasterEgg />
        <main
          className={cn(
            "relative min-h-screen bg-transparent"
          )}
        >
          {/* SCROLL PROGRESS */}
          <ScrollProgress />
          {/* NAVBAR ->  */}
          <Navbar />
          <Background />
          <div className="relative z-10 w-full">
            {children}
          </div>
        </main>
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="light"
          style={{ top: '1rem', width: 'auto', maxWidth: '90vw' }}
          toastStyle={{
            minHeight: '50px',
            fontSize: '14px',
            padding: '12px',
            borderRadius: '8px',
          }}
        />
      </body>
    </html>
  );
}
