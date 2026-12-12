
import { Navigate, Route, Routes } from 'react-router-dom'
import AdminHome from '../screens/AdminScreens/AdminHome'
import AddUser from '../screens/AdminScreens/AddUser'
import AssignTask from '../screens/AdminScreens/AssignTask'
import ChangePassword from '../screens/ChangePassword'
import Navbar from '../components/Navbar'
import ProtectedRoutes from '../components/ProtectedRoutes'


function AdminRoutes() {
  return (
    <>
      <Navbar />
      <main>
      <Routes>
        <Route element={<ProtectedRoutes allowedRoles={["admin"]} />}>
          <Route path='/' element={<AdminHome />} />
          <Route path='/add-user' element={<AddUser />} />
          <Route path='/assign-task' element={<AssignTask />} />
          <Route path='/password' element={<ChangePassword />} />
        </Route>
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
      </main>
      
    </>
  )
}

export default AdminRoutes
