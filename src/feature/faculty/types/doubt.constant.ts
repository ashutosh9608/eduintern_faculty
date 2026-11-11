// src/feature/faculty/types/doubt.constant.ts

export const DOUBT_STATUS = {
  PENDING: "pending",
  ANSWERED: "answered",
  RESOLVED: "resolved",
} as const;

export const USER_ROLE = {
  STUDENT: "STUDENT",
  FACULTY: "FACULTY",
} as const;

export const DOUBT_MESSAGES = {
  DOUBTS_FETCHED: "Doubts fetched successfully.",
  DOUBT_CREATED: "Doubt created successfully.",
  VIDEO_ID_REQUIRED: "videoId is required.",
  REQUIRED_FIELDS: "Missing required fields.",
  EMPTY_FIELDS: "Subject and message cannot be empty.",
  USER_NOT_FOUND: "User not found.",
  UNAUTHORIZED: "Unauthorized.",
};

export interface Reply {
  senderId: string;
  senderName: string;
  senderRole: "student" | "faculty";
  message: string;
  attachments?: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface Doubt {
  _id?: string;
  videoId: string;
  studentId: string;
  studentName: string;

  subject: string;
  message: string;
  attachments?: string[];

  status: "pending" | "answered" | "resolved";

  replies: Reply[];

  facultyId?: string;

  createdAt: string;
  updatedAt?: string;
}
