import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { BiophotonicChatbot } from "@/components/BiophotonicChatbot";
import { BookPageTransition } from "@/components/BookPageTransition";

export const metadata: Metadata = {
  title: "Vanderbilt • Centre of Excellence in Biophotonics & MedTech",
  description:
    "Accelerating biophotonics, optical bio-imaging, and point-of-care medical diagnostics from TRL 4 to TRL 7 commercialization.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased overflow-x-hidden">
        <ThemeProvider>
          <ScrollProgressBar />
          <Navbar />
          {/* <BookPageTransition> */}
          <main className="flex-1">{children}</main>
          {/* </BookPageTransition> */}
          <Footer />
          <BiophotonicChatbot />
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  );
}
