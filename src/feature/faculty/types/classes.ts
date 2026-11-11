// src/feature/faculty/types/classes.ts

export interface Faculty {
  _id?: string;
  id?: string;
  fullName: string;
  name?: string;
  email: string;
  contactNumber?: string;
  assignedTopic: string;
  isActive?: boolean;
  profileImage?: string;
  image?: string;
  totalVideosUploaded?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface VideoFaculty {
  _id?: string;
  fullName?: string;
  email?: string;
}

export interface Video {
  _id: string;
  id?: string;
  title: string;
  description?: string;
  youtubeUrl: string;
  topic: string;
  isLive?: boolean;
  createdBy?: "admin" | "faculty" | string;
  facultyId?: string | VideoFaculty | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateVideoPayload {
  title: string;
  description?: string;
  youtubeUrl: string;
  topic: string;
  isLive?: boolean;
  facultyId?: string | null;
  createdBy?: "admin" | "faculty" | string;
}

export interface UpdateVideoRequest {
  id: string;
  body: Partial<CreateVideoPayload>;
}

//
// RESPONSE TYPES
//

export interface FacultyResponse {
  success?: boolean;
  faculty: Faculty;
}

export interface VideosResponse {
  success?: boolean;
  data: Video[];
}

export interface VideoResponse {
  success?: boolean;
  data?: Video;
  video?: Video;
}

export interface DeleteVideoResponse {
  success?: boolean;
  message: string;
}

