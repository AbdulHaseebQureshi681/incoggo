
import  Link from "next/link";
import Image from "next/image";
export const Logo = () => (
    <Link href="/">
  <div className="flex items-center space-x-2">
      <Image className="dark:invert" src="/logo.png" alt="Logo" width={50} height={20} priority />
      <p className="text-lg font-bold">INCOGGO</p>
  </div>
    </Link>
);
