import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sharkky | Autonomous Career Agent",
  description: "The first AI agent that automates your job hunt. Scan, tailor, and apply on autopilot.",
  icons: {
    icon: "/shark-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-nexus-brand selection:text-white">
        {children}
      </body>
    </html>
  );
}
