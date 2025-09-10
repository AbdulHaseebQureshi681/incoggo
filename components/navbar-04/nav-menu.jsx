import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { Home , Contact , BotMessageSquare , Info} from "lucide-react";

export const NavMenu = (props) => (
  <NavigationMenu {...props}>
    <NavigationMenuList
      className="gap-3 space-x-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:justify-start data-[orientation=vertical]:w-full data-[orientation=vertical]:gap-0">
      <NavigationMenuItem className="data-[orientation=vertical]:w-full">
        <NavigationMenuLink asChild>
          <Link className="flex items-center data-[orientation=vertical]:w-full data-[orientation=vertical]:h-12 data-[orientation=vertical]:px-4 data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:hover:bg-accent data-[orientation=vertical]:transition-colors data-[orientation=vertical]:gap-4" href="/">
            <Home strokeWidth={2.25} className="data-[orientation=vertical]:w-5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:flex-shrink-0"/>
            <span className="text-[0.8rem] font-medium data-[orientation=vertical]:text-sm data-[orientation=vertical]:font-medium">HOME</span>
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem className="data-[orientation=vertical]:w-full">
        <NavigationMenuLink asChild>
         <Link className="flex items-center data-[orientation=vertical]:w-full data-[orientation=vertical]:h-12 data-[orientation=vertical]:px-4 data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:hover:bg-accent data-[orientation=vertical]:transition-colors data-[orientation=vertical]:gap-4" href="/chat/">
           <BotMessageSquare strokeWidth={2.25} className="data-[orientation=vertical]:w-5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:flex-shrink-0"/>
            <span className="text-[0.8rem] font-medium data-[orientation=vertical]:text-sm data-[orientation=vertical]:font-medium">CHAT</span>
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem className="data-[orientation=vertical]:w-full">
        <NavigationMenuLink asChild>
          <Link className="flex items-center data-[orientation=vertical]:w-full data-[orientation=vertical]:h-12 data-[orientation=vertical]:px-4 data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:hover:bg-accent data-[orientation=vertical]:transition-colors data-[orientation=vertical]:gap-4" href="/about">
           <Info strokeWidth={2.25} className="data-[orientation=vertical]:w-5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:flex-shrink-0"/>
            <span className="text-[0.8rem] font-medium data-[orientation=vertical]:text-sm data-[orientation=vertical]:font-medium">ABOUT</span>
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem className="data-[orientation=vertical]:w-full">
        <NavigationMenuLink asChild>
         <Link className="flex items-center data-[orientation=vertical]:w-full data-[orientation=vertical]:h-12 data-[orientation=vertical]:px-4 data-[orientation=vertical]:rounded-lg data-[orientation=vertical]:hover:bg-accent data-[orientation=vertical]:transition-colors data-[orientation=vertical]:gap-4" href="/">
            <Contact strokeWidth={2.25} className="data-[orientation=vertical]:w-5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:flex-shrink-0"/>
            <span className="text-[0.8rem] font-medium data-[orientation=vertical]:text-sm data-[orientation=vertical]:font-medium">CONTACT</span>
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
);
