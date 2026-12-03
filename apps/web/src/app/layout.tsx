import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { UdyamProvider } from "@/context/udyam-context";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "UDYAM — Skills-to-Portfolio & Client Delivery Platform",
  description:
    "Discover verified client briefs, deliver structured milestones, receive expert review, and build proof-of-work portfolios aligned with UN SDG 08.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen antialiased">
        <UdyamProvider>{children}</UdyamProvider>
      </body>
    </html>
  );
}
