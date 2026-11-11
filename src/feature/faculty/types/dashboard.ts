// src/feature/faculty/types/dashboard.ts

export interface FacultyStats {
  liveVideosCount: number;
  recordedVideosCount: number;
  totalDoubts: number;
  pendingDoubts: number;
}

export interface FacultyStatsResponse {
  success: boolean;
  data: FacultyStats;
}
