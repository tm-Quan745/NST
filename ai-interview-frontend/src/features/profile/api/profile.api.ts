import apiClient from "../../../shared/services/apiClient";
import type { User } from "../../auth/types";

export interface UpdateProfileRequest {
  fullName?: string;
  avatarUrl?: string | null;
  password?: string;
}

export const profileApi = {
  /** Lấy thông tin profile hiện tại */
  getProfile: () =>
    apiClient.get<any, { success: boolean; message: string; data: User }>(
      "/profile",
    ),

  /** Cập nhật profile */
  updateProfile: (data: UpdateProfileRequest) =>
    apiClient.put<any, { success: boolean; message: string; data: User }>(
      "/profile",
      data,
    ),
};

export default profileApi;

