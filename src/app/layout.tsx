import { ThemeProvider } from "@/components/themeprovider";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clypeus",
  description: "Detects and reports Vulnerabilities in System.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  //  linear-gradient(rgba(0, 28, 21, 0.7), rgba(0, 28, 21, 0.7)),
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={` ${outfit.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          backgroundImage: "url('/auth-background.jpg')",
          backgroundSize: "fill",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        <ThemeProvider>
          {" "}
          <Providers>{children}</Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}



// Higher Order component
// LeaveListing =>  <LeaveListing />