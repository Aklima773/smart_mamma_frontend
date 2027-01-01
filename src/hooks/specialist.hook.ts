


import { applyAsSpecialist, approveSpecialist, getAllPublicSpecialists, getAllSpecialists, getPublicSpecialistProfile, getTodayScheduleBySpecialist, verifySpecialistAccount } from "@/api";
import { PublicSpecialistParams, SpecialistParams } from "@/types";
import {
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";

export function useApplyAsSpecialist() {
  return useMutation({
    mutationFn: applyAsSpecialist,
  });
}

export function useVerifySpecialistAccount() {
  return useMutation({
    mutationFn: verifySpecialistAccount,
  });
}

export function useGetAllSpecialist(params: SpecialistParams) {
  return useQuery({
    queryKey: ["specialist", params],
    queryFn: () => getAllSpecialists(params),
  });
}

export function useGetAllPublicSpecialists(params: PublicSpecialistParams) {
  return useQuery({
    queryKey: ["specialist", "public", params],
    queryFn: () => getAllPublicSpecialists(params),
  });
}

export function useSuspenseGetPublicSpecialist(params: PublicSpecialistParams) {
  return useSuspenseQuery({
    queryKey: ["specialist", "public", params],
    queryFn: () => getAllPublicSpecialists(params),
  });
}

export function usePublicSpecialistProfile(specialistId: string) {
  return useQuery({
    queryKey: ["specialist", "public", specialistId],
    queryFn: () => getPublicSpecialistProfile(specialistId),
    enabled: !!specialistId,
  });
}

export function useSuspenseGetAllSpecialist(params: SpecialistParams) {
  return useSuspenseQuery({
    queryKey: ["specialist", params],
    queryFn: () => getAllSpecialists(params),
  });
}

export function useApproveSpecialist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: approveSpecialist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["specialist"] });
    },
  });
}

export function useGetTodayScheduleBySpecialist(params: {
  specialistId?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["schedule", params],
    queryFn: () => getTodayScheduleBySpecialist(params),
    enabled: !!params.specialistId,
  });
}