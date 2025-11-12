"use client";

import { usePathname } from "next/navigation";
import ConditionalNavbar from "@/components/navbar-04/conditional-navbar";
import Footer05Page from "@/components/footer-05/footer-05";

export default function LayoutClientWrapper({ children }) {
  const pathname = usePathname();
  const hideLayout = ["/chat"].includes(pathname);

  return (
    <>
        {!hideLayout && <ConditionalNavbar />}
      <div className="flex-1 from-background via-muted/50 to-primary/10">
        {children}
      </div>
      {!hideLayout && <Footer05Page />}
    </>
  );
}
