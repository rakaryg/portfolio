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
      <body className="paper-bg text-[#222222] text-[13px] leading-[1.6] overflow-y-scroll overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
