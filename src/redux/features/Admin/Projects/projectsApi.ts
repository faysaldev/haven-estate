import type { Project } from "@/src/types/admin.type";
import { baseApi } from "@/src/redux/baseApi/baseApi";

interface ProjectPage {
  data: Project[];
  pagination: { currentPage: number; totalPages: number; totalItems: number; itemsPerPage: number };
}

const projectsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.query<ProjectPage, { page: number; limit: number }>({
      query: (params) => ({ url: "/projects", params }),
      transformResponse: (response: { data: ProjectPage }) => response.data,
      providesTags: ["projects"],
    }),
    saveProject: builder.mutation<unknown, { id?: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: id ? `/projects/${id}` : "/projects",
        method: id ? "PUT" : "POST",
        body: data,
      }),
      invalidatesTags: ["projects", "properties"],
    }),
    deleteProject: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/projects/${id}`, method: "DELETE" }),
      invalidatesTags: ["projects"],
    }),
  }),
});

export const { useGetProjectsQuery, useSaveProjectMutation, useDeleteProjectMutation } = projectsApi;
