// src/feature/faculty/hooks/useFacultyVideos.ts

import { useGetVideosQuery } from "../api/facultyApi";

export function useFacultyVideos() {
  const query = useGetVideosQuery();

  return {
    videos: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}
