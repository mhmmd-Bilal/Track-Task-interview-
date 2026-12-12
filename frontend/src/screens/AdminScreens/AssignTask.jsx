import { useState } from "react";
import { useGetUsersQuery } from "../../features/services/userApiSlice";
import { useAddTaskMutation } from "../../features/services/taskApiSlice";

function AssignTask() {
  const [assignedTo, setAssignedTo] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [message, setMessage] = useState("");

  const { data: users, isLoading: usersLoading } = useGetUsersQuery();
  const [addTask, { isLoading }] = useAddTaskMutation();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await addTask({ assignedTo, title, description, deadline: deadline || undefined }).unwrap();
      setMessage("Task assigned");
      setTitle("");
      setDescription("");
      setDeadline("");
    } catch (error) {
      setMessage(error?.data?.message || "Failed to assign task");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Assign Task</h2>
      <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} required aria-label="User">
        <option value="">{usersLoading ? "Loading users..." : "Select user"}</option>
        {users?.map((u) => (
          <option key={u._id} value={u._id}>
            {u.name} ({u.email})
          </option>
        ))}
      </select>
      <input placeholder="Title" aria-label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea placeholder="Description" aria-label="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
      <label>
        Deadline
        <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
      </label>
      <button type="submit" disabled={isLoading}>Assign</button>
      {message && <p className="message">{message}</p>}
    </form>
  );
}

export default AssignTask;
