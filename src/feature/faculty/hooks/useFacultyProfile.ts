// src/feature/faculty/hooks/useFacultyProfile.ts

import { useGetCurrentFacultyQuery } from "../api/facultyApi";

export function useFacultyProfile() {
  const query = useGetCurrentFacultyQuery();

  return {
    faculty: query.data ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}
