import React from "react";
import { getApiStatus } from "../services/apiFootball";

export default function ApiFootballStatus() {
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState("");

  const checkConnection = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const data = await getApiStatus();
      setResult(data.response);
    } catch (err) {
      setError(err.message || "Impossible de contacter l'API.");
    } finally { setLoading(false); }
  };

  return <section className="content-panel" style={{ marginTop: 24 }}>
    <div className="panel-heading"><div><div className="eyebrow muted">CONNEXION EXTERNE</div><h3>API-Football</h3></div></div>
    <p>Testez la connexion pour vérifier que votre clé API fonctionne.</p>
    <button className="button button-lime" type="button" onClick={checkConnection} disabled={loading}>{loading ? "Vérification..." : "Tester la connexion"}</button>
    {error && <p role="alert" style={{ color: "#d94b55", marginTop: 12 }}>{error}</p>}
    {result && <div style={{ marginTop: 14 }}><b>Connexion réussie</b><p>Abonnement : {result.subscription?.plan || "—"}</p><p>Requêtes restantes aujourd'hui : {result.requests?.current ?? "—"} / {result.requests?.limit_day ?? "—"}</p></div>}
  </section>;
}
