import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoutes = ({ allowedRoles }) => {
  const { userInfo } = useSelector((state) => state.auth);

  return userInfo && allowedRoles.includes(userInfo.role) ? (
    <>
      <Outlet />
    </>
  ) : (
    <Navigate to="/" replace />
  );
};

export default ProtectedRoutes;
