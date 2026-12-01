import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Warehouse Control Tower — End-to-End Analytics Showcase",
  description:
    "Interactive executive presentation of the Warehouse Control Tower: Python Simulation, PostgreSQL Medallion Architecture, and 8-Page Power BI Control Tower.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
