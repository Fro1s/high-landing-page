import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { getMetadata } from "@/lib/utils";
import { SITE } from "@/lib/site";

// O eixo de largura (wdth) é o que permite os títulos largos e a marca estreita.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  return getMetadata(SITE.name);
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
