import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { apiSlice } from "../features/services/apiSlice";
import { useLogoutUserMutation } from "../features/services/userApiSlice";

function Navbar() {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [logoutUser] = useLogoutUserMutation();

  const logoutHandler = async () => {
    await logoutUser().catch(() => {});
    dispatch(logout());
    dispatch(apiSlice.util.resetApiState());
    toast.success("Logged out");
  };

  return (
    <nav>
      <NavLink to="/" end>Home</NavLink>
      {userInfo?.role === "admin" && (
        <>
          <NavLink to="/add-user">Add User</NavLink>
          <NavLink to="/assign-task">Assign Task</NavLink>
        </>
      )}
      <NavLink to="/password" className="push">Change Password</NavLink>
      <span className="user">{userInfo?.name}</span>
      <button className="secondary" onClick={logoutHandler}>Logout</button>
    </nav>
  );
}

export default Navbar;
