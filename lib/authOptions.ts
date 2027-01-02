// lib/authOptions.ts
import type { NextAuthOptions, Session, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
import { clearAttempts, startAttempt } from "./login-limiter";
import { LOGIN_PAGE, TOO_MANY_ATTEMPTS } from "./login";

/** Lit ADMIN_PASSWORD depuis .env sans expansion des $ par dotenv/Turbopack */
function readRawHash(): string {
  try {
    const envContent = fs.readFileSync(path.join(process.cwd(), ".env"), "utf-8");
    const match = envContent.match(/^ADMIN_PASSWORD=['"]?(.+?)['"]?\s*$/m);
    return match?.[1] ?? "";
  } catch {
    return "";
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email:    { label: "Email",    type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminHash  = readRawHash();

        if (!credentials?.email || !credentials.password || !adminEmail || !adminHash) return null;

        const ip = req.headers?.["cf-connecting-ip"] ?? req.headers?.["x-real-ip"] ?? "inconnue";
        if (!startAttempt(ip)) throw new Error(TOO_MANY_ATTEMPTS);

        // Le mot de passe est vérifié même si l'email est faux : le temps de réponse ne révèle pas l'email
        const isValid = await bcrypt.compare(credentials.password, adminHash);
        if (!isValid || credentials.email !== adminEmail) return null;

        clearAttempts(ip);
        return { id: "1", email: adminEmail, role: "admin" };
      },
    }),
  ],

  callbacks: {
    async session({ session, token }: { session: Session; token: JWT }) {
      if (token) {
        session.user = {
          id:    token.id,
          email: token.email,
          role:  token.role,
        } as any;
      }
      return session;
    },
    async jwt({ token, user }: { token: JWT; user?: User }) {
      if (user) {
        token.id    = user.id;
        token.email = user.email;
        token.role  = (user as any).role;
      }
      return token;
    },
  },

  pages: {
    signIn: LOGIN_PAGE,
  },

  secret: process.env.NEXTAUTH_SECRET,
};
