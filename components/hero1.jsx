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
    <section className="py-10">
      <div className="container mx-auto w-[90%] sm:w-[100%]">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div
            className="flex flex-col items-center text-center lg:items-start lg:text-left">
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
          <Image
            src="/logo.png"
            alt={image.alt}
            width={800}
            height={600}
            className=" w-[800px] h-[28rem] dark:invert rounded-md object-contain " />
        </div>
      </div>
    </section>
  );
};

export { Hero1 };
