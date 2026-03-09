import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoutes({ isAllowed, children }) {
    if (!isAllowed) {
        return <Navigate to="/login" />;
    }
    return children ? children : <Outlet />;
}

export default ProtectedRoutes;