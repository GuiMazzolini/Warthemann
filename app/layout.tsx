import type { Metadata } from "next";
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import "./globals.css";
import { Fraunces, Geist } from "next/font/google";
import { BookDoodles } from './components/BookDoodles'

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Andrea Warthemann",
  description: "Bücher erleben",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <div className="relative flex-1">
          <BookDoodles />
          <div className="relative z-10">{children}</div>
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
