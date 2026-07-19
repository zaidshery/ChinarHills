import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { z } from "zod";
import type { UserRole } from "@/generated/prisma/client";
import { DatabaseConfigurationError, getPrismaClient } from "@/lib/prisma";

export const adminSignInSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(12).max(128),
});

const invalidPasswordHash =
  "$2b$12$KIXQ4sX7Y8Yp5U8BIE95CewUvMGrN1CbnPhj5K0nFrqY7mM3zq5sK";

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const validation = adminSignInSchema.safeParse(credentials);

        if (!validation.success) return null;

        try {
          const db = getPrismaClient();
          const user = await db.user.findUnique({
            where: { email: validation.data.email },
          });
          const passwordMatches = await compare(
            validation.data.password,
            user?.passwordHash ?? invalidPasswordHash,
          );

          if (!user || !passwordMatches || !user.isActive) return null;

          await db.user.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() },
          });

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          };
        } catch (error) {
          if (!(error instanceof DatabaseConfigurationError)) {
            console.error("Admin authentication failed", {
              errorType: error instanceof Error ? error.name : "UnknownError",
            });
          }

          return null;
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.userId ?? token.sub ?? "");
        session.user.role = token.role as UserRole;
      }
      return session;
    },
  },
});
