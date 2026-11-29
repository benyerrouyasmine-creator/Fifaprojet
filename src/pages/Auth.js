import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Brand from "../components/Brand";
import { ArrowRight, LockKeyhole, UserRound } from "lucide-react";

export function Login() {
  const [username,setUsername]=React.useState("admin"),[password,setPassword]=React.useState("admin123"),[error,setError]=React.useState("");
  const dispatch=useDispatch(),navigate=useNavigate(),users=useSelector(s=>s.auth.users);
  const submit=e=>{e.preventDefault();const user=users.find(u=>u.username===username&&u.password===password);if(user){dispatch({type:"LOGIN",payload:{username,password}});navigate("/");}else setError("Login ou mot de passe n'est pas valide.");};
  return <div className="auth-screen"><div className="auth-visual"><Brand/><div className="auth-visual-copy"><div className="eyebrow"><span className="live-dot"/> OFFICIAL FOOTBALL HUB</div><h1>YOUR GAME.<br/><em>YOUR ARENA.</em></h1><p>Le centre de contrôle de vos compétitions de football.</p></div><small className="auth-foot">FIFA ARENA · SEASON 2026/27</small></div><div className="auth-form-side"><div className="auth-form-wrap"><div className="eyebrow muted">BIENVENUE</div><h2>Connexion</h2><p>Connectez-vous pour accéder à votre espace.</p><form onSubmit={submit}><label className="field"><span>Nom utilisateur</span><div className="input-icon"><UserRound size={17}/><input value={username} onChange={e=>setUsername(e.target.value)} required placeholder="Votre nom utilisateur"/></div></label><label className="field"><span>Mot de passe</span><div className="input-icon"><LockKeyhole size={17}/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Votre mot de passe"/></div></label>{error&&<div className="form-error">{error}</div>}<button className="button button-lime full-button">Se connecter <ArrowRight size={17}/></button></form><div className="auth-hint">Compte de démonstration : <b>admin</b> / <b>admin123</b></div><div className="auth-switch">Pas encore de compte ? <Link to="/register">Créer un compte</Link></div></div></div></div>;
}

export function Register() {
  const [form,setForm]=React.useState({nom:"",prenom:"",username:"",email:"",password:"",confirm:""}),[error,setError]=React.useState("");
  const dispatch=useDispatch(),navigate=useNavigate();
  const change=(k,v)=>setForm(f=>({...f,[k]:v}));
  const submit=e=>{e.preventDefault();if(form.password!==form.confirm){setError("Les mots de passe ne correspondent pas.");return;}const {confirm,...user}=form;dispatch({type:"REGISTER",payload:user});navigate("/login");};
  return <div className="auth-screen"><div className="auth-visual"><Brand/><div className="auth-visual-copy"><div className="eyebrow"><span className="live-dot"/> JOIN THE ARENA</div><h1>BE PART OF<br/><em>THE GAME.</em></h1><p>Créez votre compte administrateur et prenez le contrôle.</p></div><small className="auth-foot">FIFA ARENA · SEASON 2026/27</small></div><div className="auth-form-side"><div className="auth-form-wrap"><div className="eyebrow muted">NOUVEAU COMPTE</div><h2>Inscription</h2><p>Remplissez les informations pour commencer.</p><form onSubmit={submit}><div className="form-grid auth-grid">{[["nom","Nom","text"],["prenom","Prénom","text"],["username","Nom utilisateur","text"],["email","Email","email"],["password","Mot de passe","password"],["confirm","Confirmer le mot de passe","password"]].map(([k,l,t])=><label className="field" key={k}><span>{l}</span><input type={t} required value={form[k]} onChange={e=>change(k,e.target.value)}/></label>)}</div>{error&&<div className="form-error">{error}</div>}<button className="button button-lime full-button">Créer mon compte <ArrowRight size={17}/></button></form><div className="auth-switch">Déjà inscrit ? <Link to="/login">Se connecter</Link></div></div></div></div>;
}
