import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    template: "%s | Everyday Fitness",
    default: "Everyday Fitness – Best Gym in Dungri",
  },
  description: "Join Everyday Fitness, the best gym in Dungri, Valsad. Expert trainers, affordable plans from ₹999/month. Free trial available!",
  keywords: ["gym in dungri", "best gym in valsad", "fitness center valsad", "everyday fitness gym"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen flex flex-col bg-darkbg text-white">
        <Navbar />
        <main className="flex-grow pt-24">{children}</main>
        <Footer />
        <FloatingElements />
      </body>
    </html>
  );
}
