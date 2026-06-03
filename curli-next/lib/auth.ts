import { betterAuth } from "better-auth"
import { nextCookies } from "better-auth/next-js"
import { Pool } from "pg"
export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  //...your config
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  database: new Pool({
    host: "localhost",
    port: 5432,
    user: "eddieanokye",
    password: process.env.PG_SECRET,
    database: "curli",
  }),
  plugins: [nextCookies()], // make sure this is the last plugin in the array
})
