
import { useSelector } from "react-redux";
import UserRoutes from "./routes/UserRoutes";
import AdminRoutes from "./routes/AdminRoutes";
import { Navigate, Route, Routes } from "react-router-dom";
import LoginScreen from "./screens/LoginScreen";

function App() {
  const { userInfo } = useSelector((state) => state.auth);

  if (userInfo?.role === "user") return <UserRoutes />;

  if (userInfo?.role === "admin") return <AdminRoutes />;

  return (
    <>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
