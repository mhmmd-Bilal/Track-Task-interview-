import { useState } from "react";
import { useChangePasswordMutation } from "../features/services/userApiSlice";

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const submitHandler = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) return setMessage("Passwords do not match");
    try {
      const res = await changePassword({ currentPassword, newPassword }).unwrap();
      setMessage(res.message);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setMessage(error?.data?.message || "Failed to change password");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Change Password</h2>
      <input type="password" placeholder="Current password" aria-label="Current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
      <input type="password" placeholder="New password (min 8)" aria-label="New password" minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
      <input type="password" placeholder="Confirm new password" aria-label="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
      <button type="submit" disabled={isLoading}>Change Password</button>
      {message && <p className="message">{message}</p>}
    </form>
  );
}

export default ChangePassword;
