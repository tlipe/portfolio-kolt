import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { Preloader } from "@/components/Preloader";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Portfolio Profissional | Desenvolvedor Full Stack",
  description: "Portfolio profissional desenvolvido em TypeScript com arquitetura modular e design moderno.",
  keywords: ["portfolio", "typescript", "react", "nextjs", "developer", "web design"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0066CC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Preloader />
        <ParticlesBackground />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
