import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://inprgroup.it"),
  title: { default: "IN.PR. GROUP", template: "%s | IN.PR. GROUP" },
  description: "IN.PR. GROUP sviluppa soluzioni digitali, automazione e Intelligenza Artificiale per costruire imprese migliori.",
  icons: { icon: "/brand/inpr-group-logo.png", apple: "/brand/inpr-group-logo.png" },
  openGraph: {
    title: "IN.PR. GROUP",
    description: "Innovazione concreta per costruire imprese migliori.",
    url: "https://inprgroup.it",
    siteName: "IN.PR. GROUP",
    locale: "it_IT",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="it"><body>{children}</body></html>;
}
