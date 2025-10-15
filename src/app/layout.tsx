import { Inter } from "next/font/google";
import Header from "@/components/layout/header";
import "./globals.css";
import { HeaderSelector } from "@/components/layout/HeaderSelector";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], 
  display: "swap",
});


export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <HeaderSelector />
        <main>{children}</main>
      </body>
    </html>
  );
}
