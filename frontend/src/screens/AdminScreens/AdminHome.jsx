import { useState } from "react";
import { useGetTasksQuery } from "../../features/services/taskApiSlice";
import { useGetUsersQuery } from "../../features/services/userApiSlice";
import TaskList from "../../components/TaskList";

function AdminHome() {
  const { data, isLoading, error } = useGetTasksQuery();
  const { data: users } = useGetUsersQuery();
  const [status, setStatus] = useState("");
  const [userId, setUserId] = useState("");

  const tasks = data?.filter(
    (t) =>
      (!status || (t.status ?? "pending") === status) &&
      (!userId || t.assignedTo?._id === userId)
  );

  return (
    <>
      <h1>All Tasks</h1>
      <div className="filters">
        <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In progress</option>
          <option value="awaiting-approval">Awaiting approval</option>
          <option value="completed">Completed</option>
        </select>
        <select aria-label="Filter by user" value={userId} onChange={(e) => setUserId(e.target.value)}>
          <option value="">All users</option>
          {users?.map((u) => (
            <option key={u._id} value={u._id}>{u.name}</option>
          ))}
        </select>
      </div>
      <TaskList tasks={tasks} isLoading={isLoading} error={error} isAdmin />
    </>
  );
}

export default AdminHome;
