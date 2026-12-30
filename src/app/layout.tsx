import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dev Portfolio — AI Automation & Software Solutions",
  description:
    "AI Automation & Software Solutions Developer with 2+ years of experience building n8n workflows, AI agents, API integrations, chatbots, OCR, databases, and web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-[#030b14] text-slate-100 font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
