import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://mygastro.health"),
  title: {
    default: "mygastro — AI-powered Gastro Care",
    template: "%s | mygastro",
  },
  description:
    "Modern gastroenterology platform for patients and clinicians — appointments, records, and coordinated care.",
  applicationName: "mygastro",
  keywords: ["mygastro", "gastro care", "healthcare SaaS", "appointments", "telehealth"],
  openGraph: {
    title: "mygastro — AI-powered Gastro Care",
    description:
      "Modern gastroenterology platform for patients and clinicians — appointments, records, and coordinated care.",
    type: "website",
    siteName: "mygastro",
  },
  twitter: {
    card: "summary_large_image",
    title: "mygastro — AI-powered Gastro Care",
    description:
      "Modern gastroenterology platform for patients and clinicians — appointments, records, and coordinated care.",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-surface font-sans text-slate-900 antialiased">{children}</body>
    </html>
  );
}
