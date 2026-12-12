import { useUpdateTaskStatusMutation } from "../features/services/taskApiSlice";

const STATUSES = ["pending", "in-progress", "completed"];

function TaskList({ tasks, isLoading, error, showAssignee }) {
  const [updateTaskStatus] = useUpdateTaskStatusMutation();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="error">{error?.data?.message || "Failed to load tasks"}</p>;
  if (!tasks?.length) return <p className="message">No tasks yet.</p>;

  const changeStatus = async (id, status) => {
    try {
      await updateTaskStatus({ id, status }).unwrap();
    } catch (err) {
      alert(err?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Description</th>
          {showAssignee && <th>Assigned To</th>}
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
            {showAssignee && <td>{task.assignedTo?.name ?? "Deleted user"}</td>}
            <td>{new Date(task.assigned).toLocaleDateString()}</td>
            <td>{task.deadline ? new Date(task.deadline).toLocaleDateString() : "-"}</td>
            <td>
              {task?.status !== "completed" ? (
                <select
                  className={task.status ?? "pending"}
                  aria-label={`Status of ${task.title}`}
                  value={task.status ?? "pending"}
                  onChange={(e) => changeStatus(task._id, e.target.value)}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              ) : (
                <span className={`badge ${task.status ?? "pending"}`}>{task.status ?? "pending"}</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

export default TaskList;
