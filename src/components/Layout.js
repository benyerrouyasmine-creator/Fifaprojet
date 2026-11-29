import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Trophy, Shield, Users, CalendarDays, Info, LogOut, Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import Brand from "./Brand";

const links = [
  ["/", "Dashboard", LayoutDashboard],
  ["/leagues", "Championnats", Trophy],
  ["/clubs", "Clubs", Shield],
  ["/players", "Joueurs", Users],
  ["/matchs", "Matchs", CalendarDays],
  ["/about", "À propos", Info]
];

export default function Layout() {
  const [open, setOpen] = React.useState(false);
  const user = useSelector(s => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logout = () => { dispatch({ type: "LOGOUT" }); navigate("/login"); };
  return <div className="app-shell">
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="sidebar-top"><Brand /><button className="mobile-close icon-button" onClick={() => setOpen(false)}><X /></button></div>
      <div className="side-label">MENU PRINCIPAL</div>
      <nav className="side-nav">
        {links.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><Icon size={18}/><span>{label}</span></NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="season-chip"><span className="live-dot"></span><div><b>SAISON 2026/27</b><small>Compétitions actives</small></div></div>
        <div className="user-mini"><div className="avatar">{user?.prenom?.[0] || "A"}</div><div className="user-mini-copy"><b>{user?.prenom || "Admin"} {user?.nom || "Arena"}</b><small>Administrateur</small></div><button title="Déconnexion" className="icon-button logout-icon" onClick={logout}><LogOut size={17}/></button></div>
      </div>
    </aside>
    {open && <div className="sidebar-scrim" onClick={() => setOpen(false)} />}
    <main className="main-area">
      <header className="topbar">
        <button className="icon-button mobile-menu" onClick={() => setOpen(true)}><Menu /></button>
        <div className="breadcrumb"><span>FIFA ARENA</span><i>/</i><b>Centre de contrôle</b></div>
        <div className="topbar-right"><span className="system-status"><span className="live-dot"></span> SYSTÈME OPÉRATIONNEL</span><div className="avatar small">{user?.prenom?.[0] || "A"}</div></div>
      </header>
      <div className="page-content"><Outlet /></div>
      <footer className="footer"><span>© 2026 FIFA ARENA</span><span>BUILT FOR THE LOVE OF FOOTBALL <b>●</b></span></footer>
    </main>
  </div>;
}
