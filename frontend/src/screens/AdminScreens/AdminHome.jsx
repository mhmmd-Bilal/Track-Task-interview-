import { useGetTasksQuery } from "../../features/services/taskApiSlice";
import TaskList from "../../components/TaskList";

function AdminHome() {
  const { data, isLoading, error } = useGetTasksQuery();

  return (
    <>
      <h1>All Tasks</h1>
      <TaskList tasks={data} isLoading={isLoading} error={error} showAssignee />
    </>
  );
}

export default AdminHome;
