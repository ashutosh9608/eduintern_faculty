// src/feature/faculty/repository/FacultyRepository.ts

import { cacheLessApi } from "../../../lib/baseApi";
import { CreateVideoPayload, Faculty, Video } from "../types/classes";
import { FacultyStats } from "../types/dashboard";
import { Doubt } from "../types/doubt.constant";
import { CreateStudyMaterialPayload, StudyMaterial } from "../types/studyMaterials.type";

export class FacultyRepository {
  static async getStats(): Promise<FacultyStats> {
    try {
      const res = await cacheLessApi.get("/videos");
      const list: any[] = Array.isArray(res.data)
        ? res.data
        : res.data?.data || res.data?.videos || [];
      const liveVideosCount = list.filter((v: any) => v.isLive).length;
      const recordedVideosCount = list.length - liveVideosCount;
      return {
        liveVideosCount,
        recordedVideosCount,
        totalDoubts: 0,
        pendingDoubts: 0,
      };
    } catch {
      return {
        liveVideosCount: 0,
        recordedVideosCount: 0,
        totalDoubts: 0,
        pendingDoubts: 0,
      };
    }
  }

  static async getMe(): Promise<Faculty> {
    const res = await cacheLessApi.get("/faculty/me");
    return res.data?.faculty || res.data?.data || res.data;
  }

  static async getVideos(): Promise<Video[]> {
    const res = await cacheLessApi.get("/videos");
    return Array.isArray(res.data)
      ? res.data
      : res.data?.data || res.data?.videos || [];
  }

  static async getVideoById(id: string): Promise<Video> {
    const res = await cacheLessApi.get(`/videos/${id}`);
    return res.data?.data || res.data;
  }

  static async createVideo(payload: CreateVideoPayload): Promise<Video> {
    const res = await cacheLessApi.post("/videos", payload);
    return res.data?.data || res.data;
  }

  static async updateVideo(
    id: string,
    payload: Partial<CreateVideoPayload>
  ): Promise<Video> {
    const res = await cacheLessApi.put(`/videos/${id}`, payload);
    return res.data?.data || res.data;
  }

  static async deleteVideo(id: string): Promise<void> {
    await cacheLessApi.delete(`/videos/${id}`);
  }

  static async getDoubts(videoId: string): Promise<Doubt[]> {
    const res = await cacheLessApi.get(`/doubts?videoId=${videoId}`);
    return res.data?.data || (Array.isArray(res.data) ? res.data : []);
  }

  static async replyDoubt(
    id: string,
    reply: string,
    attachments: string[] = []
  ): Promise<Doubt> {
    const res = await cacheLessApi.put(`/doubts/${id}`, {
      action: "reply",
      reply,
      attachments,
    });
    return res.data?.data || res.data;
  }

  static async updateDoubtStatus(
    id: string,
    status: "pending" | "answered" | "resolved"
  ): Promise<Doubt> {
    const res = await cacheLessApi.put(`/doubts/${id}`, {
      action: "status",
      status,
    });
    return res.data?.data || res.data;
  }

  static async getStudyMaterials(videoId: string): Promise<StudyMaterial[]> {
    const res = await cacheLessApi.get(`/materials?videoId=${videoId}`);
    return (
      res.data?.materials ||
      res.data?.data ||
      (Array.isArray(res.data) ? res.data : [])
    );
  }

  static async createStudyMaterial(
    payload: CreateStudyMaterialPayload
  ): Promise<StudyMaterial> {
    const res = await cacheLessApi.post("/materials", payload);
    return res.data?.material || res.data?.data || res.data;
  }

  static async deleteStudyMaterial(id: string): Promise<void> {
    await cacheLessApi.delete(`/materials/${id}`);
  }
}
