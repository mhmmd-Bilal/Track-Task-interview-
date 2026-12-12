import { apiSlice } from "./apiSlice";

export const taskApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTasks: builder.query({
      query: () => "/api/tasks",
      providesTags: ["Task"],
    }),
    getMyTasks: builder.query({
      query: () => "/api/tasks/mine",
      providesTags: ["Task"],
    }),
    addTask: builder.mutation({
      query: (data) => ({ url: "/api/tasks", method: "POST", body: data }),
      invalidatesTags: ["Task"],
    }),
    updateTaskStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/api/tasks/${id}/status`,
        method: "PUT",
        body: { status },
      }),
      invalidatesTags: ["Task"],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useGetMyTasksQuery,
  useAddTaskMutation,
  useUpdateTaskStatusMutation,
} = taskApiSlice;
