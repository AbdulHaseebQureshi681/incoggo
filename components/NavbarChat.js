import { Button } from "@/components/ui/button";
import { NavMenu } from "@/components/navbar-04/nav-menu";
import { NavigationSheet } from "@/components/navbar-04/navigation-sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { useSession , signOut } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image";
import { Logo } from "@/components/navbar-04/logo";
import { LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
const NavbarChat = ({ isSticky = false }) => {
 
  const { data: session } = useSession();
  const router = useRouter();
  const handleSignOut = async () => {
    await signOut({ redirect: true, callbackUrl: '/login' });
  }

  return (
    <>
      <nav className={`${isSticky ? 'fixed top-4 left-4 right-4 h-16' : 'relative mx-4 h-10 p-4'}z-30`}>
        <div className="h-full flex items-center justify-between mx-auto px-3 sm:px-6 lg:px-8">
         <Logo />
          {/* Desktop Menu */}
          <NavMenu className="hidden md:block" />

          <div className="flex items-center gap-1 sm:gap-3">
            <ThemeToggle />
            {session?.user ? (<div className="flex items-center gap-1 sm:gap-2">
              <Button className={"cursor-pointer h-8 rounded-full"} title="LogOut" variant="outline" onClick={() => handleSignOut()}>
                <LogOut strokeWidth={2.25} />
              </Button>
             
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
        <div className="h-24 w-full"></div>
      )}
    </>
  );
};

export default NavbarChat;
