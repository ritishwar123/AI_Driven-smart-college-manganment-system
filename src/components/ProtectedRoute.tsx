import { Navigate } from "react-router-dom";
import { useAuth, UserRole } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard
    const roleHome: Record<UserRole, string> = {
      student: "/student",
      faculty: "/faculty",
      hod: "/dashboard",
      admin: "/admin",
    };
    return <Navigate to={roleHome[user.role]} replace />;
  }

  return <>{children}</>;
}
