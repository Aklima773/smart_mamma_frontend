import { useMutation, useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { applyAsSpecialist, approveSpecialist, getAllSpecialist, verifySpecialistAccount } from "@/api";
import { SpecialistParams } from "@/types";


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
    queryFn: () => getAllSpecialist(params),
  });
}


export function useSuspenseGetAllSpecialist(params: SpecialistParams) {
  return useSuspenseQuery({
    queryKey: ["specialist", params],
    queryFn: () => getAllSpecialist(params),
  });
}

// export function useApproveSpecialist(params: SpecialistParams) {
//   return useMutation({
//     mutationFn: approveSpecialist,
//   });
// }

export function useApproveSpecialist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: approveSpecialist,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["specialist"],
      });
    },

    onError: (error) => {
      console.error("Specialist approval failed:", error);
    },
  });
}