import apiClient from "@/lib/apiClient";
import { ApiResponse, ApproveSpecialistPayload, Specialist, SpecialistApplicationPayload, SpecialistParams, VerifyAccountPayload } from "@/types";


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

export function getAllSpecialist(params: SpecialistParams) {
  return apiClient<ApiResponse<Specialist[]>>("/api/v1/specialist/all-specialist", {
    params,
  });
}

export function approveSpecialist(payload: ApproveSpecialistPayload) {
  return apiClient("/api/v1/specialist/approve-specialist", {
    method: "PATCH",
    body: payload,
  });
}