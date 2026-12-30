import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
export function RequireAuth() {
  const { user, loading } = useAuth(); const location = useLocation();
  if (loading) return <div className="loading-state">Restoring your session…</div>;
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}
