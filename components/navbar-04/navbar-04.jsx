import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import { ThemeToggle } from "@/components/theme-toggle";

const Navbar04Page = ({ isSticky = true }) => {
  return (
    <>
      {/* Conditional navbar positioning */}
      <nav className={`${isSticky ? 'fixed top-6 inset-x-4 h-16' : 'relative mx-4 mt-6 mb-6 h-16 p-4'} bg-background/80 backdrop-blur-md border border-border max-w-[1200px] mx-auto rounded-full shadow-lg z-30`}>
        <div className="h-full flex items-center justify-between mx-auto px-6 lg:px-8">
          <Logo />

          {/* Desktop Menu */}
          <NavMenu className="hidden md:block" />

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="outline" className="hidden sm:inline-flex rounded-full">
              Sign In
            </Button>
            <Button className="rounded-full">Get Started</Button>

            {/* Mobile Menu */}
            <div className="md:hidden">
              <NavigationSheet />
            </div>
          </div>
        </div>
      </nav>
      
      {/* Only add spacer if navbar is sticky */}
      {isSticky && (
        <div className="h-24"></div>
      )}
    </>
  );
};

export default Navbar04Page;
