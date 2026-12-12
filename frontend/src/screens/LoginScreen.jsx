import { useState } from "react";
import { toast } from "react-toastify";
import { useLoginUserMutation } from "../features/services/userApiSlice";
import { useDispatch } from "react-redux";
import { setCredentials } from "../features/auth/authSlice";

function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const [loginUser, { isLoading }] = useLoginUserMutation();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ email, password }).unwrap();
      dispatch(setCredentials(res));
      toast.success(`Welcome, ${res.name}`);
    } catch (error) {
      toast.error(error?.data?.message || "Login failed. Is the server running?");
    }
  };

  return (
    <div className="center">
      <form onSubmit={submitHandler}>
        <h2>Track Employee</h2>
        <input type="email" placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" aria-label="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" disabled={isLoading}>{isLoading ? "Logging in..." : "Login"}</button>
      </form>
    </div>
  );
}

export default LoginScreen;
