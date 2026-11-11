// src/feature/faculty/hooks/useFacultyDoubt.ts

import { useGetDoubtsQuery } from "../api/facultyApi";

export function useFacultyDoubts(videoId: string) {
  const query = useGetDoubtsQuery(
    { videoId },
    {
      skip: !videoId,
    }
  );

  return {
    doubts: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}
