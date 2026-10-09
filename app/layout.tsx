import type { Metadata } from "next";
import Layout from "./components/Layout";
import "./globals.css";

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
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}