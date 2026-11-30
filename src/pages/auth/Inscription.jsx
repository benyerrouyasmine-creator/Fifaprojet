import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Brand from "../../components/Brand";
import { ArrowRight, LockKeyhole, UserRound } from "lucide-react";

export default function Inscription() {
  const [form,setForm]=React.useState({nom:"",prenom:"",username:"",email:"",password:"",confirm:""}),[error,setError]=React.useState("");
  const dispatch=useDispatch(),navigate=useNavigate(),users=useSelector(s=>s.auth.users);
  const change=(k,v)=>setForm(f=>({...f,[k]:v}));
  const submit=e=>{e.preventDefault();if(form.password!==form.confirm){setError("Les mots de passe ne correspondent pas.");return;}if(users.some(u=>u.username===form.username)){setError("Ce nom utilisateur existe déjà.");return;}const {confirm,...user}=form;dispatch({type:"REGISTER",payload:user});navigate("/login");};
  return <div className="auth-screen"><div className="auth-visual"><Brand/><div className="auth-visual-copy"><div className="eyebrow"><span className="live-dot"/> JOIN THE ARENA</div><h1>BE PART OF<br/><em>THE GAME.</em></h1><p>Créez votre compte administrateur et prenez le contrôle.</p></div><small className="auth-foot">FIFA ARENA · SEASON 2026/27</small></div><div className="auth-form-side"><div className="auth-form-wrap"><div className="eyebrow muted">NOUVEAU COMPTE</div><h2>Inscription</h2><p>Remplissez les informations pour commencer.</p><form onSubmit={submit}><div className="form-grid auth-grid">{[["nom","Nom","text"],["prenom","Prénom","text"],["username","Nom utilisateur","text"],["email","Email","email"],["password","Mot de passe","password"],["confirm","Confirmer le mot de passe","password"]].map(([k,l,t])=><label className="field" key={k}><span>{l}</span><input type={t} required value={form[k]} onChange={e=>change(k,e.target.value)}/></label>)}</div>{error&&<div className="form-error">{error}</div>}<button className="button button-lime full-button">Créer mon compte <ArrowRight size={17}/></button></form><div className="auth-switch">Déjà inscrit ? <Link to="/login">Se connecter</Link></div></div></div></div>;
}
