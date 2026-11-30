import React from "react";
import { Trophy } from "lucide-react";

export default function Brand({ compact = false }) {
  return <div className={`brand ${compact ? "brand-compact" : ""}`}>
    <div className="brand-mark"><Trophy size={22} strokeWidth={2.4} /></div>
    {!compact && <div className="brand-copy"><strong>FIFA<span>ARENA</span></strong><small>FOOTBALL MANAGEMENT</small></div>}
  </div>;
}
