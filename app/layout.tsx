import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import ChatWidget from "./ChatWidget";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Dubai Business Setup Advisory | Avyanco Business Consultancy",
  description:
    "Expert business advisory for entrepreneurs and investors entering the UAE market. Compare mainland, free zone and offshore structures, estimate costs and get a tailored roadmap.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      {process.env.NEXT_PUBLIC_GTM_ID && (
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
      )}
      <body>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
