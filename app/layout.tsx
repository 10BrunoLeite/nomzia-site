import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-interface",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nomzia.example"),
  title: "NOMZIA | Naomi Bistline",
  description:
    "Official editorial portfolio of Naomi Bistline — film, portraiture and creative work.",
  openGraph: {
    title: "NOMZIA | Naomi Bistline",
    description: "A cinematic editorial portfolio.",
    images: ["/img/portrait.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
