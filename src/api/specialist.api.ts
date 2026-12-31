import apiClient from "@/lib/apiClient";
import { ApiResponse, ApproveSpecialistPayload, PublicSpecialistParams, PublicSpecialistProfile, Specialist, SpecialistApplicationPayload, SpecialistParams, VerifyAccountPayload } from "@/types";
import { Schedule } from "@/types/schedule.type";

export function applyAsSpecialist(payload: SpecialistApplicationPayload) {
  const formData = new FormData();

  formData.append("data", JSON.stringify(payload.data));
  formData.append("resume", payload.resume);

  for (const file of payload.additionalFiles) {
    formData.append("additionalFiles", file);
  }

  return apiClient("/api/v1/specialist/apply-as-specialist", {
    method: "POST",
    body: formData,
  });
}

export function verifySpecialistAccount(payload: VerifyAccountPayload) {
  return apiClient("/api/v1/specialist/apply-as-specialist/verify-email", {
    method: "POST",
    body: payload,
  });
}

export function getAllSpecialists(params: SpecialistParams) {
  return apiClient<ApiResponse<Specialist[]>>("/api/specialist/all-specialist", {
    params,
  });
}

export function approveSpecialist(payload: ApproveSpecialistPayload) {
  return apiClient("/api/v1/specialist/approve-specialist", {
    method: "PATCH",
    body: payload,
  });
}

export function getAllPublicSpecialists(params: PublicSpecialistParams) {
  return apiClient<ApiResponse<PublicSpecialistProfile[]>>(
    "/api/v1/specialist/public/all-specialists",
    {
      params,
    },
  );
}

export function getPublicSpecialistProfile(specialistId: string) {
  return apiClient<ApiResponse<PublicSpecialistProfile>>(
    `/api/v1/specialist/public/${specialistId}`,
  );
}

export function getTodayScheduleBySpecialist(params: {
  specialistId?: string;
  page?: number;
  limit?: number;
}) {
  return apiClient<ApiResponse<Schedule[]>>("/api/v1/schedule/public/available-today", {
    params,
  });
}