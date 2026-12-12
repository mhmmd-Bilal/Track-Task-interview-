import { useGetMyTasksQuery } from "../../features/services/taskApiSlice";
import TaskList from "../../components/TaskList";

function UserHome() {
  const { data, isLoading, error } = useGetMyTasksQuery();

  return (
    <>
      <h1>My Tasks</h1>
      <TaskList tasks={data} isLoading={isLoading} error={error} canEditStatus />
    </>
  );
}

export default UserHome;
