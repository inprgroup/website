import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IN.PR. GROUP",
  description:
    "Technology, AI and Digital Transformation for modern businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}