// src/feature/auth/types/auth.types.ts

export type UserRole = "ADMIN" | "FACULTY" | "STUDENT" | "AGENT";

export interface LoginRequest {
  loginId?: string;
  email?: string;
  password: string;
}

export interface CurrentUser {
  id?: string;
  _id?: string;
  fullName: string;
  email: string;
  role: UserRole;
  profileImage?: string;
  assignedTopic?: string;
  contactNumber?: string;
  isActive?: boolean;
}

export interface CookieConfig {
  name: string;
  value: string;
  options: {
    httpOnly: boolean;
    secure: boolean;
    sameSite: "lax" | "strict" | "none";
    path: string;
    maxAge: number;
    domain?: string;
  };
}

export interface LoginSuccess {
  success: true;
  message: string;
  token: string;
  cookie?: CookieConfig;
  user: CurrentUser;
}

export interface LoginError {
  success: false;
  code?:
    | "INVALID_CREDENTIALS"
    | "PAYMENT_PENDING"
    | "REGISTRATION_INCOMPLETE"
    | "ACCOUNT_DISABLED";
  message: string;
  error?: string;
  studentId?: string;
}

export type LoginResponse = LoginSuccess | LoginError;

export interface ApiResponse<T = any> {
  success: boolean;
  status?: number;
  message?: string;
  data?: T;
  user?: T;
  faculty?: T;
  error?: string;
}

