import type { Metadata } from "next";
import "./globals.css";
import { Inter, Poppins } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "ShortFuse | YouTube Shorts Automation",
  description: "Plan, script, and schedule high-impact YouTube Shorts with an AI-assisted production pipeline."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(79,132,255,0.25),_transparent_55%)]">
          {children}
        </div>
      </body>
    </html>
  );
}
