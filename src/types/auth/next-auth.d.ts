import type { UserResponse } from './auth-types';

declare module "next-auth" {
  interface Session {
    id: string;
    user: UserResponse;
    accessToken: string;
    refreshToken: string;
    expiration?: string;
    hasCompletedOnboarding?: boolean;
  }

  interface User {
    user: UserResponse;
    accessToken: string;
    refreshToken: string;
    expiration?: string;
    hasCompletedOnboarding?: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    user: UserResponse;
    accessToken: string;
    refreshToken: string;
    expiration?: string;
    hasCompletedOnboarding?: boolean;
  }
}
