import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ParallaxWrapper } from "@/components/layout/ParallaxWrapper";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dra. Ingrid Gontijo - Odontopediatra em Caldas Novas",
  description: "Odontopediatria com amor, paciência e diversão. Cuidando de sorrisos para toda a vida em Caldas Novas - GO",
  keywords: "odontopediatra, dentista infantil, Caldas Novas, odontologia infantil, Dra Ingrid Gontijo",
  icons: {
    icon: '/images/logos/logo-circular.png',
    apple: '/images/logos/logo-circular.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${montserrat.variable} antialiased font-sans`}
      >
        <ParallaxWrapper>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </ParallaxWrapper>
      </body>
    </html>
  );
}