import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";
import ConditionalNavbar from "@/components/navbar-04/conditional-navbar";
import { ThemeProvider } from "@/components/theme-provider";
import Footer05Page from "@/components/footer-05/footer-05";
import LayoutClientWrapper from "@/components/LayoutClientWrapper";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Fundora",
  description: "A modern web application built with Next.js 15 that replicates core Patreon functionality.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
            <SessionWrapper>
            <LayoutClientWrapper>
              <div className="flex-1 from-background via-muted/50 to-primary/10">
                {children}
              </div>
      
              
            </LayoutClientWrapper>
          </SessionWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
