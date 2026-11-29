import React, { useEffect, useState } from "react";

const BASE = process.env.REACT_APP_SPORTS_API;

export default function ClubBadge({ club, size = "normal" }) {
  const [logo, setLogo] = useState(null);

  useEffect(() => {
    if (!club?.name) return;
    let cancelled = false;

    async function fetchLogo() {
      try {
        const res = await fetch(
          `${BASE}/searchteams.php?t=${encodeURIComponent(club.name)}`
        );
        const data = await res.json();
        const teams = data.teams ?? [];
        const team =
          teams.find((t) => t.strCountry === "Morocco") ?? teams[0];
        if (!cancelled) setLogo(team?.strBadge ?? null);
      } catch (err) {
        console.error(err);
      }
    }

    fetchLogo();
    return () => {
      cancelled = true;
    };
  }, [club?.name]);

  if (!club) return <div className={`club-badge ${size}`}>?</div>;

  return (
    <div className={`club-badge ${size} ${logo ? "has-logo" : ""}`}>
      {logo ? (
        <img
          src={logo}
          alt={club.name}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      ) : (
        <span>{club.shortName?.[0] || club.name?.[0]}</span>
      )}
    </div>
  );
}