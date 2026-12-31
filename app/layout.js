import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Clearora | Premium Professional Cleaning Services",
  description: "Clearora Cleaning Service. A Cleaner Home. A Clearer Life. Professional residential and commercial cleaning services.",
  keywords: ["cleaning service", "house cleaning", "maid service", "commercial cleaning", "deep cleaning", "clearora"],
  authors: [{ name: "Clearora Team" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <head>
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WGQPCH5K"
          strategy="beforeInteractive"
        />
        <script
          id="gtm-init"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-clearora-bg font-sans text-primary-navy">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
