import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resume Manager | FrogAPI Style",
  description: "Get hired. Work smart.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-frog-brand selection:text-frog-dark">
        {children}
      </body>
    </html>
  );
}
