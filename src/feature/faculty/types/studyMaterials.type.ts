// src/feature/faculty/types/studyMaterials.type.ts

export type FileType = "pdf" | "ppt" | "doc" | "image" | "other";

export interface StudyMaterial {
  _id: string;
  videoId: string;
  facultyId: string;
  title: string;
  driveLink: string;
  fileType: FileType;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStudyMaterialPayload {
  videoId: string;
  title: string;
  driveLink: string;
  fileType: FileType;
}
