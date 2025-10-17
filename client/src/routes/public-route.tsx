import { useAuth } from "@/context/use-auth";
import { ROUTES } from "@/lib/constant";
import { Navigate, Outlet } from "react-router-dom";

export default function PublicRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (isAuthenticated) return <Navigate to={ROUTES.AUTH.PRODUCT} replace />;

  return <Outlet />;
}
