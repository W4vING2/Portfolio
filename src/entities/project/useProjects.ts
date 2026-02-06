import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/shared/api/client";
import type { Project } from "./types";

type ProjectsResponse = { projects: Project[] };

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data } = await apiClient.get<ProjectsResponse>("/api/projects");
      return data.projects;
    },
  });
}
