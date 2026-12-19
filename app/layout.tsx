import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Layout from "./components/Layout";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Explore o Mundo",
  description:
    "Descubra destinos incríveis e planeje sua próxima viagem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={poppins.className}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}