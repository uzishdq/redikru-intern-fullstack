import { Routes, Route, Navigate } from "react-router-dom";
import PublicRoute from "./public-route";
import PrivateRoute from "./private-route";
import LoginPage from "@/pages/login-page";
import RegisterPage from "@/pages/register-page";
import ProductPage from "@/pages/product-page";
import { ROUTES } from "@/lib/constant";

export default function AppRouter() {
  return (
    <Routes>
      {/* 🏠 Redirect root (/) ke /login */}
      <Route path="/" element={<Navigate to={ROUTES.PUBLIC.LOGIN} replace />} />

      {/* 🟢 Public Routes */}
      <Route element={<PublicRoute />}>
        <Route path={ROUTES.PUBLIC.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.PUBLIC.REGISTER} element={<RegisterPage />} />
      </Route>

      {/* 🔒 Private Routes */}
      <Route element={<PrivateRoute />}>
        <Route path={ROUTES.AUTH.PRODUCT} element={<ProductPage />} />
      </Route>

      {/* 🚫 Fallback */}
      <Route path="*" element={<h1>404 | Not Found</h1>} />
    </Routes>
  );
}
