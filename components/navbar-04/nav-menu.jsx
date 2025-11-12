"use client";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home , Contact , BotMessageSquare , Info} from "lucide-react";

export const NavMenu = (props) => {
  const pathname = usePathname();
  const isChatPage = pathname === '/chat';
  const isActive = (path) => {
    
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  const getActiveClasses = (path) => {
    const baseClasses = "flex items-center data-[orientation=vertical]:w-full data-[orientation=vertical]:h-12 data-[orientation=vertical]:px-4 data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:transition-colors data-[orientation=vertical]:gap-4";
    const activeClasses = "bg-accent text-accent-foreground data-[orientation=vertical]:bg-accent data-[orientation=vertical]:text-accent-foreground";
    const inactiveClasses = "data-[orientation=vertical]:hover:bg-accent";
    
    return `${baseClasses} ${isActive(path) ? activeClasses : inactiveClasses}`;
  };

  return (
    <NavigationMenu {...props}>
      <NavigationMenuList
        className="gap-3 space-x-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:justify-start data-[orientation=vertical]:w-full data-[orientation=vertical]:gap-0">
        <NavigationMenuItem className="data-[orientation=vertical]:w-full">
          <NavigationMenuLink asChild>
            <Link className={getActiveClasses('/')} href="/">
              <Home strokeWidth={2.25} className="data-[orientation=vertical]:w-5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:flex-shrink-0"/>
            {!isChatPage && <span className="text-[0.8rem] font-medium data-[orientation=vertical]:text-sm data-[orientation=vertical]:font-medium">HOME</span>}
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem className="data-[orientation=vertical]:w-full">
          <NavigationMenuLink asChild>
           <Link className={getActiveClasses('/chat')} href="/chat/">
             <BotMessageSquare strokeWidth={2.25} className="data-[orientation=vertical]:w-5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:flex-shrink-0"/>
              {!isChatPage && <span className="text-[0.8rem] font-medium data-[orientation=vertical]:text-sm data-[orientation=vertical]:font-medium">CHAT</span>}
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem className="data-[orientation=vertical]:w-full">
          <NavigationMenuLink asChild>
            <Link className={getActiveClasses('/about')} href="/about">
             <Info strokeWidth={2.25} className="data-[orientation=vertical]:w-5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:flex-shrink-0"/>
             {!isChatPage && <span className="text-[0.8rem] font-medium data-[orientation=vertical]:text-sm data-[orientation=vertical]:font-medium">ABOUT</span>}
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem className="data-[orientation=vertical]:w-full">
          <NavigationMenuLink asChild>
           <Link className={getActiveClasses('/contact')} href="/contact">
              <Contact strokeWidth={2.25} className="data-[orientation=vertical]:w-5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:flex-shrink-0"/>
              {!isChatPage && <span className="text-[0.8rem] font-medium data-[orientation=vertical]:text-sm data-[orientation=vertical]:font-medium">CONTACT</span>}
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};
