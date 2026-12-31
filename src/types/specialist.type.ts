import { UserRole } from "./user.type";


export interface SpecialistApplicationData {
  user: {
    name: string;
    email: string;
  };
  specialist: {
    specialization: string;
    licenseNumber: string;
    qualifications: string;
    experienceYears: number;
    contactNumber: string;
    address: string;
    consultationFee: number | undefined;
    bio: string;
  };
}

export interface SpecialistUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  emailVerified: boolean;
}

export interface SpecialistApplicationPayload {
  resume: File;
  additionalFiles: File[];
  data: SpecialistApplicationData;
}

export type SpecialistVerificationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface Specialist {
  id: string;
  name: string;
  email: string;
  address?: string | null;
  specialization: string;
  licenseNumber: string;
  qualifications: string;
  experienceYears: number;
  bio?: string | null;
  emailVerified?: boolean;
  consultationFee?: number | string | null;
  contactNumber?: string | null;
  verificationStatus: SpecialistVerificationStatus;
  rejectionReason?: string | null;
  reviewedBy?: string | null;
  reviewedAt?: string | null;
  resume?: string | null;
  additionalFiles?: { url: string; publicId: string }[] | null;
  isDeleted: boolean;
  deletedAt?: null | string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  user: SpecialistUser;
}

export interface SpecialistParams {
  verificationStatus?: SpecialistVerificationStatus;
  page?: number;
  limit?: number;
  searchTerm?: string;
  sortOrder?: "desc" | "asc";
  totalPages?: number;

}


export interface ApproveSpecialistPayload {
  specialistId: string;
  verificationStatus: "APPROVED" | "REJECTED";
  rejectionReason?: string;
}

export interface PublicSpecialistProfile {
  id: string;
  name: string;
  specialization: string;
  licenseNumber: string;
  qualifications: string;
  experienceYears: number;
  bio?: string | null;
  consultationFee?: number | string | null;
  createdAt: string;
}

export interface PublicSpecialistParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  specialization?: string;
  sortBy?: string;
  sortOrder?: "desc" | "asc";
}