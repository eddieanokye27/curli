import { Button } from "@/src/components/ui/button";
import { auth } from "@/src/lib/auth";
import { authClient } from "@/src/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar2() {
  const router = useRouter();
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
        <Link href="/settings">
          <Button>Settings</Button>
        </Link>
        <Button
          onClick={async () => {
            await authClient.signOut({
              fetchOptions: {
                onSuccess: () => router.push("/lp"),
              },
            });
            const session = await authClient.getSession();
            console.log(session?.data?.user?.email);
          }}
        >
          Log Out
        </Button>
      </div>
    </div>
  );
}
