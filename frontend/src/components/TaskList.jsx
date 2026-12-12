import { useUpdateTaskStatusMutation } from "../features/services/taskApiSlice";

const USER_STATUSES = ["pending", "in-progress", "completed"];

function TaskList({ tasks, isLoading, error, isAdmin }) {
  const [updateTaskStatus] = useUpdateTaskStatusMutation();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="error">{error?.data?.message || "Failed to load tasks"}</p>;
  if (!tasks?.length) return <p>No tasks found.</p>;

  const changeStatus = async (id, status) => {
    try {
      await updateTaskStatus({ id, status }).unwrap();
    } catch (err) {
      alert(err?.data?.message || "Failed to update status");
    }
  };

  const statusCell = (task) => {
    const status = task.status ?? "pending";

    if (isAdmin && status === "awaiting-approval") {
      return (
        <>
          <span className="badge awaiting-approval">awaiting approval</span>{" "}
          <button onClick={() => changeStatus(task._id, "completed")}>Approve</button>{" "}
          <button className="secondary" onClick={() => changeStatus(task._id, "in-progress")}>Reject</button>
        </>
      );
    }

    if (isAdmin || status === "awaiting-approval" || status === "completed") {
      return <span className={`badge ${status}`}>{status.replace("-", " ")}</span>;
    }

    return (
      <select
        className={status}
        aria-label={`Status of ${task.title}`}
        value={status}
        onChange={(e) => changeStatus(task._id, e.target.value)}
      >
        {USER_STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    );
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Description</th>
          {isAdmin && <th>Assigned To</th>}
          <th>Assigned</th>
          <th>Deadline</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task._id}>
            <td>{task.title}</td>
            <td>{task.description}</td>
            {isAdmin && <td>{task.assignedTo?.name ?? "Deleted user"}</td>}
            <td>{new Date(task.assigned).toLocaleDateString()}</td>
            <td>{task.deadline ? new Date(task.deadline).toLocaleDateString() : "-"}</td>
            <td>{statusCell(task)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TaskList;
