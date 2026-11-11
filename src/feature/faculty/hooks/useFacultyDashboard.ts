// src/feature/faculty/hooks/useFacultyDashboard.ts

import { useGetFacultyStatsQuery } from "../api/facultyApi";

export function useFacultyDashboard() {
  const query = useGetFacultyStatsQuery();

  return {
    stats: query.data ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}
