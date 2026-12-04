import type { Metadata } from "next";
import { UdyamProvider } from "@/context/udyam-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "UDYAM — Find projects. Build together.",
  description: "Discover projects, collaborate with people, and show what you can do with UDYAM.",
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
