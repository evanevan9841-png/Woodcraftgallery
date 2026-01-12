import type { Metadata } from "next";
import { Playfair_Display, Italiana, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const italiana = Italiana({
  variable: "--font-italiana",
  subsets: ["latin"],
  weight: "400",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wood Craft Gallery | Traditional Art in Kathmandu",
  description: "A digital sanctuary for traditional Nepali wooden art, sculptures, paintings, and drawings. Located in Dhumbharahi, Kathmandu. Promoting traditional art and artists.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${italiana.variable} ${montserrat.variable} font-sans antialiased bg-[#fdfaf6] text-[#2c2c2c]`}
      >
        {children}
      </body>
    </html>
  );
}
