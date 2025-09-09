
import Link from "next/link";
import Image from "next/image";

export const Logo = () => (
  <Link href="/">
    <div className="flex items-center space-x-2">
      <Image 
        className="dark:invert transition-all duration-200" 
        src="/logo.png" 
        alt="INCOGGO Logo" 
        width={50} 
        height={20} 
        priority 
        unoptimized={process.env.NODE_ENV === 'development'}
      />
      <p className="text-lg font-bold">INCOGGO</p>
    </div>
  </Link>
);
