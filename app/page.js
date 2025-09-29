"use client"
import LandingPage from "@/components/LandingPage";
import { useSession } from "next-auth/react";
import Homepage from "@/components/homepage";

export default function Home() {
  const { data: session } = useSession();

  return (
    <>
    {session?.user ? <Homepage /> : <LandingPage />}
    </>
  );
}
