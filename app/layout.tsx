import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import IntroAnimation from "./intro";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import CartHydration from "./components/Cart/CartHydration";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tanini Restaurant",
  description: "Restaurant Based in batumi",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartHydration />
        <IntroAnimation />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
