import React from "react";

export default function ClubBadge({ club, size = "normal" }) {
  if (!club) return <div className={`club-badge ${size}`}>?</div>;
  return <div className={`club-badge ${size}`} style={{ "--club-color": club.color || "#b7e34a" }}>
    <span>{club.logo || club.shortName?.[0] || club.name?.[0]}</span>
  </div>;
}
