// src/feature/faculty/service/FacultyService.ts

import { FacultyRepository } from "../repository/FacultyRepository";
import { CreateVideoPayload, Faculty, Video } from "../types/classes";
import { FacultyStats } from "../types/dashboard";
import { Doubt } from "../types/doubt.constant";
import { CreateStudyMaterialPayload, StudyMaterial } from "../types/studyMaterials.type";

export class FacultyService {
  static async getDashboardStats(): Promise<FacultyStats> {
    return FacultyRepository.getStats();
  }

  static async getProfile(): Promise<Faculty> {
    return FacultyRepository.getMe();
  }

  static async getVideos(): Promise<Video[]> {
    return FacultyRepository.getVideos();
  }

  static async getVideo(id: string): Promise<Video> {
    return FacultyRepository.getVideoById(id);
  }

  static async addVideo(payload: CreateVideoPayload): Promise<Video> {
    if (!payload.title || !payload.youtubeUrl) {
      throw new Error("Title and YouTube URL are required");
    }
    return FacultyRepository.createVideo(payload);
  }

  static async updateVideo(id: string, payload: Partial<CreateVideoPayload>): Promise<Video> {
    return FacultyRepository.updateVideo(id, payload);
  }

  static async deleteVideo(id: string): Promise<void> {
    return FacultyRepository.deleteVideo(id);
  }

  static async getDoubts(videoId: string): Promise<Doubt[]> {
    return FacultyRepository.getDoubts(videoId);
  }

  static async replyToDoubt(id: string, reply: string): Promise<Doubt> {
    if (!reply.trim()) {
      throw new Error("Reply cannot be empty");
    }
    return FacultyRepository.replyDoubt(id, reply.trim());
  }

  static async resolveDoubt(id: string): Promise<Doubt> {
    return FacultyRepository.updateDoubtStatus(id, "resolved");
  }

  static async getStudyMaterials(videoId: string): Promise<StudyMaterial[]> {
    return FacultyRepository.getStudyMaterials(videoId);
  }

  static async addStudyMaterial(payload: CreateStudyMaterialPayload): Promise<StudyMaterial> {
    if (!payload.title || !payload.driveLink) {
      throw new Error("Title and Drive link are required");
    }
    return FacultyRepository.createStudyMaterial(payload);
  }

  static async removeStudyMaterial(id: string): Promise<void> {
    return FacultyRepository.deleteStudyMaterial(id);
  }
}
