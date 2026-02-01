import type { User } from "next-auth";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import ApiService from "@/services/api-service";
import {
  LoginResponse,
  TokenVerificationRequest,
} from "@/types/auth/auth-types";

const handler = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // Session max age (in seconds)
  },
  pages: {
    signIn: "/auth/sign-in",
    signOut: "/auth/sign-in",
  },
  secret: process.env.NEXT_AUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        secretId: { label: "Secret ID", type: "text" },
        secretToken: { label: "OTP Code", type: "text" },
      },
      async authorize(credentials) {
        try {
          if (
            !credentials ||
            !credentials.email ||
            !credentials.secretId ||
            !credentials.secretToken
          ) {
            throw new Error("Email, secret ID, and OTP are required");
          }

          const verificationPayload: TokenVerificationRequest = {
            email: credentials.email,
            id: credentials.secretId,
            secretToken: credentials.secretToken,
          };

          const response = await ApiService.post<
            LoginResponse | any,
            TokenVerificationRequest
          >("/auth/token-verification", verificationPayload);
          const loginData = (response?.data ?? response) as LoginResponse;

          if (loginData?.accessToken && loginData?.user) {
            return {
              user: loginData.user,
              accessToken: loginData.accessToken,
              refreshToken: loginData.refreshToken,
              hasCompletedOnboarding: loginData.user.hasCompletedOnboarding,
            } as User;
          }

          throw new Error(
            response?.message ??
              "Authentication failed: missing tokens or user data"
          );
        } catch (error) {
          throw new Error(
            (error as Error).message || "Invalid credentials or account issue"
          );
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.user.id;
        token.user = user.user;
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.hasCompletedOnboarding = user.hasCompletedOnboarding;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.id = token.id;
        session.user = token.user;
        session.accessToken = token.accessToken;
        session.refreshToken = token.refreshToken;
        session.hasCompletedOnboarding = token.hasCompletedOnboarding;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };
