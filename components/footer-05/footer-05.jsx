import { Separator } from "@/components/ui/separator";
import {
  GithubIcon,
  TwitchIcon,
  TwitterIcon,
  InstagramIcon,
  FacebookIcon,
  LinkedinIcon
} from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/navbar-04/logo";
import { YoutubeIcon } from "lucide-react";

const footerLinks = [
  {
    title: "Overview",
    href: "#",
  },
  {
    title: "Features",
    href: "#",
  },
  {
    title: "Pricing",
    href: "#",
  },
  {
    title: "Careers",
    href: "#",
  },
  {
    title: "Help",
    href: "#",
  },
  {
    title: "Privacy",
    href: "#",
  },
];

const Footer05Page = () => {
  return (
    <div className="min-h-[4rem] flex flex-col">
      <footer className="border-t">
        <div className="max-w-(--breakpoint-xl) mx-auto">
          <div className="py-12 flex flex-col justify-start items-center">
            {/* Logo */}
         <Logo />

            {/* <ul className="mt-6 flex items-center gap-4 flex-wrap">
              {footerLinks.map(({ title, href }) => (
                <li key={title}>
                  <Link href={href} className="text-muted-foreground hover:text-foreground">
                    {title}
                  </Link>
                </li>
              ))}
            </ul> */}
          </div>
          <Separator />
          <div
            className="py-8 flex flex-col-reverse sm:flex-row items-center justify-center gap-x-2 gap-y-5 px-6 xl:px-0">
            {/* Copyright */}
            <span className="text-muted-foreground">
              &copy; {new Date().getFullYear()}{" "}
              <Link href="/" target="_blank">
                INCOGGO
              </Link>
              . All rights reserved.
            </span>

            {/* <div className="flex items-center gap-5 text-muted-foreground">
              <Link href="#" target="_blank">
                <InstagramIcon className="h-5 w-5" />
              </Link>
              <Link href="#" target="_blank">
                <FacebookIcon className="h-5 w-5" />
              </Link>
              <Link href="#" target="_blank">
                <LinkedinIcon className="h-5 w-5" />
              </Link>
              <Link href="#" target="_blank">
                <GithubIcon className="h-5 w-5" />
              </Link>
            </div> */}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer05Page;
