import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raka Ryandra Guntara | Fullstack Engineer",
  description: "Fullstack Engineer portfolio — a showcase of my work and passion for development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="web2-page-bg text-[#1f2d3d] text-[13px] leading-relaxed overflow-y-scroll overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
