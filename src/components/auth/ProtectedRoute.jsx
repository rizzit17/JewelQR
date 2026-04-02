import { Navigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth.jsx";
import LoadingSkeleton from "../shared/LoadingSkeleton";
import { auth } from "../../firebase/config";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, profile, loading } = useAuth();
  const location = useLocation();
  const authUser = user || auth.currentUser;
  const hasResolvedMismatch = !loading && (!authUser || !profile || !allowedRoles.includes(profile.role));

  if (loading || (authUser && !profile)) {
    return (
      <div className="mx-auto flex min-h-screen max-w-4xl items-center px-4">
        <LoadingSkeleton className="h-80 w-full" />
      </div>
    );
  }

  if (hasResolvedMismatch) {
    toast.error("Access denied.");
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
