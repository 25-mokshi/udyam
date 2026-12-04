import type { Metadata } from "next";
import { UdyamProvider } from "@/context/udyam-context";
import "./globals.css";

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
    <html lang="en">
      <body className="min-h-screen antialiased">
        <UdyamProvider>{children}</UdyamProvider>
      </body>
    </html>
  );
}
