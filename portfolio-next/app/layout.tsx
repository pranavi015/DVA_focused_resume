import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pranavi Mathur",
  description: "Data Analyst Portfolio for Pranavi Mathur",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
