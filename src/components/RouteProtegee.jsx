import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

// Redirige vers /login si l'utilisateur n'est pas connecté.
export default function RouteProtegee({ children }) {
  const connecte = useSelector(s => s.auth.isAuthenticated);
  const location = useLocation();
  return connecte ? children : <Navigate to="/login" replace state={{ from: location }} />;
}
