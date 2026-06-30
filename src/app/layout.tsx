import type { Metadata } from "next";
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";

export const metadata: Metadata = {
  title: "Step Into Your PLACE",
  description:
    "A leadership book and companion diagnostics for Purposeful Pursuit, Limitless Learning, Ambitious Agility, Confident Culture, and Expedient Evolution."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
