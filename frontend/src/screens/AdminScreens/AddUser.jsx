import { useState } from "react";
import { toast } from "react-toastify";
import { useAddUserMutation } from "../../features/services/userApiSlice";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [addUser, { isLoading }] = useAddUserMutation();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await addUser({ name, email }).unwrap();
      toast.success(`${name} added. Default password: 123456789`);
      setName("");
      setEmail("");
    } catch (error) {
      toast.error(error?.data?.message || "Could not add user");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Add User</h2>
      <input placeholder="Name" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <input type="email" placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <button type="submit" disabled={isLoading}>Add User</button>
    </form>
  );
}

export default AddUser;
