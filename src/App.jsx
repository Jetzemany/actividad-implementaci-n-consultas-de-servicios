import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./security/authContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import Users from "./pages/users/Users";
import UserList from "./pages/users/UserList";
import UserFindOne from "./pages/users/UserFindOne";
import UserCreate from "./pages/users/UserCreate";
import Error404 from "./pages/Error404";
import "./components/styles.css";

function App() {
  const { isLoggedIn } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      
     <Route element={<ProtectedRoutes isAllowed={isLoggedIn} />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/users" element={<Users />}>
          <Route index element={<UserList />} />
          <Route path=":id" element={<UserFindOne />} />
          <Route path="create" element={<UserCreate />} />
        </Route>
      </Route>

      <Route path="*" element={<Error404 />} />
    </Routes>
  );
}

export default App;