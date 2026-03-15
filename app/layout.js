import localFont from "next/font/local";
import "./globals.css";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";
import ConditionalNavbar from "@/components/navbar-04/conditional-navbar";
import { ThemeProvider } from "@/components/theme-provider";
import Footer05Page from "@/components/footer-05/footer-05";
import LayoutClientWrapper from "@/components/LayoutClientWrapper";
import OnboardWrapper from "@/components/OnboardWrapper";

const geistSans = localFont({
  src: "../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Incoggo",
  description: "An anonymous social media platform to share your thoughts freely.",
  manifest: "/manifest.json",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
            <SessionWrapper>
            <LayoutClientWrapper>
              <OnboardWrapper>
                {children}
              </OnboardWrapper>
            </LayoutClientWrapper>
          </SessionWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
