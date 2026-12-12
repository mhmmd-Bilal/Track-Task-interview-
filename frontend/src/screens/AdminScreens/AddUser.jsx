import { useState } from "react";
import { useAddUserMutation } from "../../features/services/userApiSlice";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [addUser, { isLoading }] = useAddUserMutation();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await addUser({ name, email }).unwrap();
      setMessage(res.message);
      setName("");
      setEmail("");
    } catch (error) {
      setMessage(error?.data?.message || "Failed to add user");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Add User</h2>
      <input placeholder="Name" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <input type="email" placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <button type="submit" disabled={isLoading}>Add User</button>
      {message && <p className="message">{message}</p>}
    </form>
  );
}

export default AddUser;
