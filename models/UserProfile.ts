// models/UserProfile.ts

export interface UserProfileDTO {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  dietary_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  displayName: string | null;
  avatarUrl: string | null;
  dietaryNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfileUpdate {
  display_name?: string | null;
  avatar_url?: string | null;
  dietary_notes?: string | null;
}

export function userProfileFromDTO(dto: UserProfileDTO): UserProfile {
  return {
    id: dto.id,
    displayName: dto.display_name,
    avatarUrl: dto.avatar_url,
    dietaryNotes: dto.dietary_notes,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
  };
}
