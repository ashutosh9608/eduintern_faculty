// src/feature/faculty/api/facultyApi.ts

import { baseApi } from "../../../lib/baseApi";
import { Doubt } from "../types/doubt.constant";
import { CreateStudyMaterialPayload, StudyMaterial } from "../types/studyMaterials.type";
import { CreateVideoPayload, Faculty, Video } from "../types/classes";
import { FacultyStats, FacultyStatsResponse } from "../types/dashboard";

export const facultyApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFacultyStats: builder.query<FacultyStats, void>({
      query: () => "/videos",
      transformResponse: (response: any): FacultyStats => {
        const videos: any[] = Array.isArray(response)
          ? response
          : response?.data || response?.videos || [];
        const liveVideosCount = videos.filter((v: any) => v.isLive).length;
        const recordedVideosCount = videos.length - liveVideosCount;
        return {
          liveVideosCount,
          recordedVideosCount,
          totalDoubts: 0,
          pendingDoubts: 0,
        };
      },
      providesTags: ["FacultyStats"],
    }),

    // Faculty
    getCurrentFaculty: builder.query<Faculty, void>({
      query: () => "/faculty/me",
      transformResponse: (response: any) =>
        response?.faculty || response?.data || response,
      providesTags: ["Faculty"],
    }),

    // Videos
    getVideos: builder.query<Video[], void>({
      query: () => "/videos",
      transformResponse: (response: any) =>
        Array.isArray(response)
          ? response
          : response?.data || response?.videos || [],
      providesTags: ["Video"],
    }),

    getVideo: builder.query<Video, string>({
      query: (id) => `/videos/${id}`,
      transformResponse: (response: any) => response?.data || response,
      providesTags: (_result, _error, id) => [{ type: "Video", id }],
    }),

    createVideo: builder.mutation<Video, CreateVideoPayload>({
      query: (body) => ({
        url: "/videos",
        method: "POST",
        body,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["Video", "FacultyStats"],
    }),

    updateVideo: builder.mutation<
      Video,
      {
        id: string;
        body: Partial<CreateVideoPayload>;
      }
    >({
      query: ({ id, body }) => ({
        url: `/videos/${id}`,
        method: "PUT",
        body,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["Video", "FacultyStats"],
    }),

    deleteVideo: builder.mutation<void, string>({
      query: (id) => ({
        url: `/videos/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Video", "FacultyStats"],
    }),

    getDoubts: builder.query<Doubt[], { videoId: string }>({
      query: ({ videoId }) => `/doubts?videoId=${videoId}`,
      transformResponse: (response: any) =>
        response?.doubts || response?.data || (Array.isArray(response) ? response : []),
      providesTags: ["Doubt"],
    }),

    getDoubt: builder.query<Doubt, string>({
      query: (id) => `/doubts/${id}`,
      transformResponse: (response: any) => response?.doubt || response?.data || response,
      providesTags: (_result, _error, id) => [{ type: "Doubt", id }],
    }),

    replyDoubt: builder.mutation<
      Doubt,
      {
        id: string;
        reply: string;
        attachments?: string[];
      }
    >({
      query: ({ id, reply, attachments }) => ({
        url: `/doubts/${id}`,
        method: "PUT",
        body: {
          action: "reply",
          reply,
          attachments,
        },
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["Doubt", "FacultyStats"],
    }),

    updateDoubtStatus: builder.mutation<
      Doubt,
      {
        id: string;
        status: "pending" | "answered" | "resolved";
      }
    >({
      query: ({ id, status }) => ({
        url: `/doubts/${id}`,
        method: "PUT",
        body: {
          action: "status",
          status,
        },
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["Doubt", "FacultyStats"],
    }),

    // ======================= STUDY MATERIALS =======================

    getStudyMaterials: builder.query<StudyMaterial[], { videoId: string }>({
      query: ({ videoId }) => `/materials?videoId=${videoId}`,
      transformResponse: (response: any) =>
        response?.materials ||
        response?.data ||
        (Array.isArray(response) ? response : []),
      providesTags: ["StudyMaterial"],
    }),

    createStudyMaterial: builder.mutation<
      StudyMaterial,
      CreateStudyMaterialPayload
    >({
      query: (body) => ({
        url: "/materials",
        method: "POST",
        body,
      }),
      transformResponse: (response: any) =>
        response?.material || response?.data || response,
      invalidatesTags: ["StudyMaterial"],
    }),

    deleteStudyMaterial: builder.mutation<void, string>({
      query: (id) => ({
        url: `/materials/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["StudyMaterial"],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetFacultyStatsQuery,
  useGetCurrentFacultyQuery,
  useGetVideosQuery,
  useGetVideoQuery,
  useCreateVideoMutation,
  useUpdateVideoMutation,
  useDeleteVideoMutation,
  useGetDoubtsQuery,
  useGetDoubtQuery,
  useReplyDoubtMutation,
  useUpdateDoubtStatusMutation,
  useGetStudyMaterialsQuery,
  useCreateStudyMaterialMutation,
  useDeleteStudyMaterialMutation,
} = facultyApi;
