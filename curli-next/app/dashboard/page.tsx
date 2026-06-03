"use client"

import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import Navbar2 from "@/components/ui/Navbar2"

export default function DashboardPage() {
  const router = useRouter()
  console.log(authClient.useSession().data?.user)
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
  )
}
