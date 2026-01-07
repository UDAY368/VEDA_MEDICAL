import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vedha Medical Services - Trusted Diagnostic Services at Your Doorstep",
  description: "Vedha Medical Services brings world-class pathology testing to Hyderabad. As an authorized sample collection center for Dr. Lal PathLabs, we ensure accurate results with the convenience of home collection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}


