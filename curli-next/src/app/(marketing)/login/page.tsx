"use client";

import { authClient, signIn } from "@/src/lib/auth-client";
import { sign } from "crypto";
import { Home } from "lucide-react";

export default function LoginForm() {
  const handleGoogleLogin = async () => {
    authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
  };

  return (
    <div className="w-full max-w-md rounded-3xl border bg-background p-8 shadow-sm">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-muted-foreground">
          Sign in to continue to your account
        </p>
      </div>

      <button
        onClick={handleGoogleLogin}
        className="flex w-full items-center justify-center gap-3 rounded-xl border px-4 py-3 font-medium transition hover:bg-muted"
      >
        <Home className="h-5 w-5" />
        Continue with Google
      </button>

      <div className="mt-6 text-center text-sm text-muted-foreground">
        By continuing, you agree to our Terms and Privacy Policy.
      </div>
    </div>
  );
}
