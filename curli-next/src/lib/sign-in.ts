"use client";

import { authClient } from "@/src/lib/auth-client";
import { BetterAuthPlugin } from "better-auth";
import { createAuthMiddleware } from "better-auth/api";

export function handleFirstTimeSignIn() {
  //check database to see if user exists
  return {
    id: "first-time-sign-in-plugin",
    hooks: {
      before: [
        {
          matcher: (context) => {
            return context.path == "/sign-in/email";
          },
          handler: createAuthMiddleware(async (ctx) => {
            return {
              context: ctx,
            };
          }),
        },
      ],
      after: [
        {
          matcher: (context) => {
            return context.path == "/sign-up/email";
          },
          handler: createAuthMiddleware(async (ctx) => {
            return ctx.json({
              message: "Hello World",
            });
          }),
        },
      ],
    },
  } satisfies BetterAuthPlugin;
}
