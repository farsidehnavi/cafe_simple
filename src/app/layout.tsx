import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Source_Sans_3,
  Josefin_Sans,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Primary font for headings, body, and buttons
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-sans",
});

// Thin geometric font for the logo text
// const josefinSans = Josefin_Sans({
//   subsets: ["latin"],
//   weight: ["300", "400"],
//   variable: "--font-josefin",
// });

// Add this in the html tag props
// ${josefinSans.variable}

export const metadata: Metadata = {
  title: "Ember & Oat",
  description: "Brewed To Perfection, Served With Love",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSans.variable}`}
    >
      <body className="font-sans bg-[#F3E5D4] text-[#3E312B] antialiased">
        {children}
      </body>
    </html>
  );
}
