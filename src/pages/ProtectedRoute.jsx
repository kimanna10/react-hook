import { Navigate } from "react-router"
import { useAuth } from "../context/AuthContext";
function ProtectedRoute({ children }) {
    const { isLogin } = useAuth()
    if (!isLogin) {
        return <Navigate to="/login" replace />
    }

    return children;
}
export default ProtectedRoute