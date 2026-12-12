import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoutes from "../components/ProtectedRoutes";
import Navbar from "../components/Navbar";
import UserHome from "../screens/UserScreens/UserHome";
import ChangePassword from "../screens/ChangePassword";

function UserRoutes() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route element={<ProtectedRoutes allowedRoles={["user"]} />}>
            <Route path="/" element={<UserHome />} />
            <Route path="/password" element={<ChangePassword />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default UserRoutes;
