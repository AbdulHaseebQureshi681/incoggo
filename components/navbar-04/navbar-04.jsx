import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import { ThemeToggle } from "@/components/theme-toggle";

const Navbar04Page = () => {
  return (
    <div className="min-h-[20vh] md:min-h-[10vh] bg-background">
      <nav
        className="fixed top-6 inset-x-4 h-16 bg-background/80 backdrop-blur-md border border-border max-w-(--breakpoint-xl) mx-auto rounded-full shadow-lg">
        <div className="h-full flex items-center justify-between mx-auto px-4">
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
    </div>
  );
};

export default Navbar04Page;
