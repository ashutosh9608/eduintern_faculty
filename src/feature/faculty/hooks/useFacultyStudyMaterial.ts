// src/feature/faculty/hooks/useFacultyStudyMaterial.ts

import { useGetStudyMaterialsQuery } from "../api/facultyApi";

export function useFacultyStudyMaterials(videoId: string) {
  const query = useGetStudyMaterialsQuery(
    { videoId },
    {
      skip: !videoId,
    }
  );

  return {
    materials: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}
