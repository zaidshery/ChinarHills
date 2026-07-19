"use server";

import { AuthError } from "next-auth";
import { adminSignInSchema, signIn, signOut } from "../../../auth";
import { DatabaseConfigurationError } from "@/lib/prisma";
import {
  consumeRateLimit,
  getRequestIdentifier,
  RateLimitConfigurationError,
} from "@/lib/security/rate-limit";
import { normalizePlainText } from "@/lib/security/text";

export type AdminLoginState = {
  error: string;
  email: string;
};

export async function adminLoginAction(
  _previousState: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const email = normalizePlainText(String(formData.get("email") ?? "").slice(0, 254));
  const password = String(formData.get("password") ?? "").slice(0, 128);
  const validation = adminSignInSchema.safeParse({ email, password });

  if (!validation.success) {
    return { error: "Enter a valid administrator email and password.", email };
  }

  try {
    const requestIdentifier = await getRequestIdentifier();
    const ipLimit = await consumeRateLimit("admin-login:ip", requestIdentifier, {
      limit: 20,
      windowMs: 15 * 60 * 1000,
    });
    const accountLimit = await consumeRateLimit(
      "admin-login:account",
      `${requestIdentifier}:${validation.data.email}`,
      { limit: 5, windowMs: 15 * 60 * 1000 },
    );

    if (!ipLimit.allowed || !accountLimit.allowed) {
      return {
        error: "Too many sign-in attempts. Wait a few minutes and try again.",
        email,
      };
    }

    await signIn("credentials", {
      ...validation.data,
      redirectTo: "/admin/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error: "Sign-in failed. Check your credentials and administrator configuration.",
        email,
      };
    }
    if (
      error instanceof DatabaseConfigurationError ||
      error instanceof RateLimitConfigurationError
    ) {
      return {
        error: "Administrator sign-in is not configured for this deployment.",
        email,
      };
    }
    throw error;
  }

  return { error: "", email: "" };
}

export async function adminLogoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}
