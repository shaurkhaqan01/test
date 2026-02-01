import type { UserResponse } from "@/types/auth/auth-types";

export interface LoginRequest {
  email: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserResponse;
}
