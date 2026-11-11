// src/feature/auth/api/authApi.ts

import { baseApi } from "../../../lib/baseApi";
import {
  ApiResponse,
  CurrentUser,
  LoginRequest,
  LoginResponse,
  UserRole,
} from "../types/auth.types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest & { role?: UserRole }>({
      query: (credentials) => ({
        url: "/faculty/login",
        method: "POST",
        body: {
          email: credentials.email || credentials.loginId,
          password: credentials.password,
        },
      }),
      transformResponse: (response: any): LoginResponse => {
        if (response?.success) {
          const faculty = response.faculty || response.user || response.data;
          const user: CurrentUser = {
            id: faculty?.id || faculty?._id,
            _id: faculty?._id || faculty?.id,
            fullName: faculty?.fullName || faculty?.name || "",
            email: faculty?.email || "",
            role: "FACULTY",
            assignedTopic: faculty?.assignedTopic,
            contactNumber: faculty?.contactNumber,
            isActive: faculty?.isActive,
          };

          return {
            success: true,
            message: response.message || "Login successful",
            token: response.token || "",
            cookie: response.cookie,
            user,
          };
        }
        return response;
      },
      invalidatesTags: ["Auth", "Faculty"],
    }),

    getCurrentUser: builder.query<ApiResponse<CurrentUser>, void>({
      query: () => "/faculty/me",
      transformResponse: (response: any): ApiResponse<CurrentUser> => {
        const faculty = response?.faculty || response?.data || response?.user;
        if (faculty) {
          const user: CurrentUser = {
            id: faculty._id || faculty.id,
            _id: faculty._id || faculty.id,
            fullName: faculty.fullName || faculty.name || "",
            email: faculty.email || "",
            role: "FACULTY",
            assignedTopic: faculty.assignedTopic,
            contactNumber: faculty.contactNumber,
            isActive: faculty.isActive,
          };

          return {
            success: true,
            data: user,
            user,
            message: response.message,
          };
        }
        return response;
      },
      providesTags: ["Auth", "Faculty"],
    }),

    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: [
        "Auth",
        "Faculty",
        "FacultyStats",
        "Video",
        "Doubt",
        "StudyMaterial",
      ],
    }),
  }),
  overrideExisting: true,
});

export const {
  useLoginMutation,
  useGetCurrentUserQuery,
  useLazyGetCurrentUserQuery,
  useLogoutMutation,
} = authApi;
