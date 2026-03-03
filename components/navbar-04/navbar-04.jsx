import { Button } from "@/components/ui/button";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { useSession , signOut } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image";
import { Logo } from "./logo";
import { LogOut } from "lucide-react";
import Link from "next/link";

const Navbar04Page = ({ isSticky = true }) => {
 
  const { data: session } = useSession();

  return (
    <>
      {/* Conditional navbar positioning */}
      <nav className={`${isSticky ? 'fixed top-4 left-4 right-4 h-16' : 'relative mx-4 mt-6 mb-6 h-16 p-4'} bg-background/80 backdrop-blur-md border border-border max-w-[1200px] mx-auto rounded-full shadow-lg z-30`}>
        <div className="h-full flex items-center justify-between mx-auto px-3 sm:px-6 lg:px-8">
         <Logo />
          {/* Desktop Menu */}
          <NavMenu className="hidden md:block" />

          <div className="flex items-center gap-1 sm:gap-3">
            <ThemeToggle />
            {session?.user ? (<div className="flex items-center gap-1 sm:gap-2">
              <Button className={"cursor-pointer"} title="LogOut" variant="outline" onClick={() => signOut()}>
                <LogOut strokeWidth={2.25} />
              </Button>
              <Link href={`/${session.user.username}`}>
                <Avatar title="Profile" className="h-10 w-10 sm:h-12 sm:w-12 cursor-pointer">
                  {session.user.profileImage && (
                    <AvatarImage src={session.user.profileImage} alt={session.user.name} />
                  )}
                  <AvatarFallback className="text-lg font-semibold">{session.user.name?.charAt(0).toUpperCase() || "?"}</AvatarFallback>
                </Avatar>
              </Link>
            </div>
            ) :
          
            <Link href="/login">
              <Button variant="outline" className="hidden sm:inline-flex rounded-full">
                Sign In
              </Button>
            </Link>
          
            }
            {/* Mobile Menu */}
            <div className="md:hidden">
              <NavigationSheet />
            </div>
          </div>
        </div>
      </nav>
      
      {/* Only add spacer if navbar is sticky */}
      {isSticky && (
        <div className="h-28 w-full"></div>
      )}
    </>
  );
};

export default Navbar04Page;
