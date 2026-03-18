"use client"
import LandingPage from "@/components/LandingPage";
import { useSession } from "next-auth/react";
import Homepage from "@/components/homepage";
import LoadingSpinner from "@/components/LoadingSpinner";
import Script from "next/script";
export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <LoadingSpinner text="Loading INCOGGO..." />;
  }

  return (
    <>
      <Script async src="https://www.googletagmanager.com/gtag/js?id=G-4RX4H1262R" />
      <Script id="ga-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-4RX4H1262R');
      `}</Script>
      {session?.user ? <Homepage /> : <LandingPage />}
    </>
  );
}
