import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

//the page to render if logged in 
export default function ProtectedRoute({ children }) {
    //logged in?
    const { user } = useAuth();

    //go to login page if not logged in
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}