import type { Metadata, Viewport } from "next";
import { Lexend, Noto_Sans_Khmer } from "next/font/google";
import type { ReactNode } from "react";
import { LANGUAGE_STORAGE_KEY } from "@/shared/language";
import "./globals.css";

const khmer = Noto_Sans_Khmer({
  subsets: ["khmer"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-khmer-face",
  display: "swap",
});

const latin = Lexend({
  subsets: ["latin"],
  variable: "--font-latin-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: "One Apply",
  description: "CamDX Hackathon 2026 prototype. Apply once, with consent, using verified data.",
  appleWebApp: { capable: true, title: "One Apply" },
};

export const viewport: Viewport = { themeColor: "#FDEFE4" };

const LANGUAGE_BOOTSTRAP = `try{var l=localStorage.getItem("${LANGUAGE_STORAGE_KEY}");if(l==="km"||l==="en"){document.documentElement.dataset.lang=l;document.documentElement.lang=l}}catch(e){}`;

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="km" data-lang="km" suppressHydrationWarning className={`${khmer.variable} ${latin.variable}`}>
    <head>
      {/* Applies the saved language before the first paint, so there is no flash of the wrong one. */}
      <script dangerouslySetInnerHTML={{ __html: LANGUAGE_BOOTSTRAP }} />
    </head>
    <body>{children}</body>
  </html>
);

export default RootLayout;
