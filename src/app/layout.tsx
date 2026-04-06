import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Calderfields Golf & Country Club | Walsall, West Midlands",
  description: "Established in 1983, Calderfields is an 18-hole parkland golf course in Walsall, West Midlands. Featuring a par 73 championship course, hotel accommodation, wedding venue, and fine dining.",
  keywords: "golf club, Walsall, West Midlands, golf course, wedding venue, hotel, country club, parkland golf",
  openGraph: {
    title: "Calderfields Golf & Country Club",
    description: "18-hole parkland golf course with hotel, weddings & dining in Walsall",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f8f6f1] text-[#1a1a1a]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
