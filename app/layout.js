import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Mopora | Premium Professional Cleaning Services Canada",
  description: "Canada's most reliable and detail-oriented professional cleaning service. Serving Toronto, Vancouver, Calgary, Ottawa, and Montreal. Book online in 60 seconds!",
  keywords: ["cleaning service", "house cleaning", "maid service", "commercial cleaning", "deep cleaning", "Toronto cleaning", "Vancouver cleaning", "Calgary cleaning"],
  authors: [{ name: "Mopora Team" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-mopora-cream font-sans text-primary-charcoal">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
