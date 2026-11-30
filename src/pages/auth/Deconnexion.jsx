import React from "react";
import { Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";

// Page /logout : déconnecte l'utilisateur puis redirige vers la page de connexion.
export default function Deconnexion() {
  const dispatch = useDispatch();
  React.useEffect(() => { dispatch({ type: "LOGOUT" }); }, [dispatch]);
  return <Navigate to="/login" replace />;
}
