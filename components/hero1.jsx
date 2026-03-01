"use client";

import { ArrowRight, ArrowUpRight ,BotMessageSquare , LogIn } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import dynamic from 'next/dynamic';
import Link from "next/link";
const Typewriter = dynamic(() => import('typewriter-effect'), {
  ssr: false,
});
const Hero1 = ({
  badge = "✨ Air University's Exclusive Platform",
  heading = "Incoggo: Where You Can…",
  buttons = {
    primary: {
      text: "Sign in with your campus account",
      url: "/login",
    },
    secondary: {
      text: "Start Anonymous Chatting",
      url: "/chat",
    },
  },
  changingText = [
    "Chat Anonymously...",
    "Connect Exclusively with Air University Student Email For Now...",
    "Post Without Judgment...",
    "Connect With Your Batch...",
    "Share Freely...",
    "Stay Campus-Exclusive...",
    "Join the Buzz...",
  ],
  image = {
    src: "./logo.png",
    alt: "Hero section demo image showing interface components",
  }
}) => {
  return (
    <section className="py-10 overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 max-w-7xl mx-auto">
          <div
            className="flex flex-col items-center text-center lg:items-start lg:text-left w-full lg:w-1/2">
            {badge && (
              <Badge variant="outline">
                {badge}
                <ArrowUpRight className="ml-2 size-4" />
              </Badge>
            )}
            <h1 className="my-6 text-pretty text-4xl font-bold lg:text-6xl">
              {heading}
            </h1>
            <div className="text-muted-foreground mb-8 max-w-xl lg:text-2xl">
              <Typewriter
                options={{
                  strings: changingText,
                  autoStart: true,
                  loop: true,
                }}
              />
            </div>
            <div
              className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
              {buttons.primary && (
                <Button asChild className="w-full sm:w-auto">

                  <Link href={buttons.primary.url}>{buttons.primary.text}
                  
                  <LogIn className="size-4" />
                  </Link>
                
                </Button>
              )}
              {buttons.secondary && (
                <Button asChild variant="outline" className="w-full sm:w-auto">
                  <Link href={buttons.secondary.url}>
                    {buttons.secondary.text}
                    <BotMessageSquare className="size-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
         
            <div className="relative w-full max-w-[25rem]">
              <Image
                src="/logo.png"
                alt={image.alt}
                width={1000}
                height={0}
                className="h-auto dark:invert rounded-md object-contain"
              />
            </div>
        
        </div>
      </div>
    </section>
  );
};

export { Hero1 };
