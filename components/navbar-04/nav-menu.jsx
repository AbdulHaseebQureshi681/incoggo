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
      className="gap-3 space-x-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start data-[orientation=vertical]:justify-start">
      <NavigationMenuItem>
        <NavigationMenuLink asChild>
          <Link className="flex items-center " href="/">
            <Home strokeWidth={2.25}/>
            <span className="text-[0.8rem] font-regular">HOME</span>
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink asChild>
         <Link className="flex items-center " href="/chat/">
           <BotMessageSquare strokeWidth={2.25} />
            <span className="text-[0.8rem] font-regular">CHAT</span>
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink asChild>
          <Link className="flex items-center " href="/">
           <Info strokeWidth={2.25} />
            <span className="text-[0.8rem] font-regular">ABOUT</span>
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink asChild>
         <Link className="flex items-center " href="/">
            <Contact strokeWidth={2.25} />
            <span className="text-[0.8rem] font-regular">CONTACT</span>
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
);
