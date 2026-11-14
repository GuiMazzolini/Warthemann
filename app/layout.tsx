import type { Metadata } from "next";
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import "./globals.css";
import { Source_Serif_4 } from "next/font/google";
import { BookDoodles } from './components/BookDoodles'

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
});


export const metadata: Metadata = {
  title: "Andrea Warthemann",
  description: "Bücher erleben",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} h-full antialiased`}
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
