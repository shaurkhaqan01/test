export interface UserResponse {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  role: string;
  companyId: string;
  isFirstLogin: boolean;
  isEmailConfirmed: boolean;
  isForceLoggedOut: boolean;
  hasCompletedOnboarding?: boolean;
  domainScrapped?: boolean;
  companyName?: string;
  companyDomain?: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserResponse;
  expiration: string; // Consider using Date if you plan to parse it
}

export interface LoginRequest {
  email: string;
}
export interface SignUpRequest {
  name: string;
  email: string;
}
export interface CompanyDataUpdateRequest {
  name: string;
  domain: string;
  type: string;
}

export interface ResendOtpRequest {
  secretId: string;
}

export interface DomainScrapeRequest {
  name: string;
}

export type DomainScrapeResponse<T = unknown> = T;

export interface LoginInitResponse {
  message: string;
  secretId: string;
}

export interface TokenVerificationRequest {
  email: string;
  id: string;
  secretToken: string;
}

export interface ForgotPasswordRequest {
  email: string;
  resetPasswordURL: string;
}
export interface ChangePasswordRequest {
  userId: number | null;
  newPassword: string;
  confirmNewPassword: string;
  IsLoginFirstTime: boolean | string;
  emailConfirmationToken: string;
}

export interface SignUpRequest {
  name: string;
  email: string;
}
