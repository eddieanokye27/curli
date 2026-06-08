import { Button } from "@/src/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="fixed top-4 right-4 left-4 flex max-w-full items-center justify-between rounded-3xl border-1 bg-white/50 p-2 backdrop-blur-sm">
      <div className="flex flex-row items-center gap-1">
        <Image
          src="/curli_logo_v4.png"
          alt="Curli logo"
          width={25}
          height={25}
          priority
        />
        <div className="font-inter font-bold">Curli</div>
      </div>
      <div className="flex gap-2">
        <Button>Sign In</Button>
        <Link href="/login">
          <Button>Log In</Button>
        </Link>
      </div>
    </div>
  );
}
