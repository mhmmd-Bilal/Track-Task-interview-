import { useSelector } from "react-redux";
import UserRoutes from "./routes/UserRoutes";
import AdminRoutes from "./routes/AdminRoutes";
import { Navigate, Route, Routes } from "react-router-dom";
import LoginScreen from "./screens/LoginScreen";
import { ToastContainer } from "react-toastify";

function App() {
  const { userInfo } = useSelector((state) => state.auth);

  let routes;
  if (userInfo?.role === "user") routes = <UserRoutes />;
  else if (userInfo?.role === "admin") routes = <AdminRoutes />;
  else
    routes = (
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );

  // one container for the whole app, so toasts survive the login/logout switch
  return (
    <>
      {routes}
      <ToastContainer position="bottom-center" autoClose={3000} theme="dark" />
    </>
  );
}

export default App;
