import apiClient from "@/lib/apiClient";
import type {
  LoginPayload,
  RegistrationPayload,
  VerifyAccountPayload,
} from "@/types";

export function userLogin(payload: LoginPayload) {
  return apiClient("/api/auth/login", { method: "POST", body: payload });
}

export function verifyAccount(payload: VerifyAccountPayload) {
  return apiClient("/api/users/verify-email", {
    method: "POST",
    body: payload,
  });
}

export function userRegistration(payload: RegistrationPayload) {
  return apiClient("/api/users/register", { method: "POST", body: payload });
}

export function userLogout() {
  return apiClient("/api/auth/logout", { method: "POST" });
}

export function getMe() {
  return apiClient("/api/users/me");
}

export function googleOAuth(payload: { idToken: string }) {
  return apiClient("/api/auth/google", { method: "POST", body: payload });
}
