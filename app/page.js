"use client"
import LandingPage from "@/components/LandingPage";
import { useSession } from "next-auth/react";
import Homepage from "@/components/homepage";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <LoadingSpinner text="Loading INCOGGO..." />;
  }

  return (
    <>
    {session?.user ? <Homepage /> : <LandingPage />}
    </>
  );
}
