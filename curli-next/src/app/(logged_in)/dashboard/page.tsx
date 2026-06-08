"use client";

import { Button } from "@/src/components/ui/button";
import { authClient } from "@/src/lib/auth-client";
import { useRouter } from "next/navigation";
import Navbar2 from "@/src/components/ui/Navbar2";

export default function DashboardPage() {
  const router = useRouter();
  console.log(authClient.useSession().data?.user);
  return (
    <>
      <Navbar2 />
      <Button
        className="m-24"
        onClick={() => console.log(authClient.useSession().data?.user?.email)}
      >
        Get User
      </Button>
    </>
  );
}
