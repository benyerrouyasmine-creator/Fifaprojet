import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import { EntityList, EntityForm, EntityDetail } from "./pages/EntityPages";
import { Login, Register } from "./pages/Auth";

function Protected({children}) { const ok=useSelector(s=>s.auth.isAuthenticated); const location=useLocation(); return ok?children:<Navigate to="/login" replace state={{from:location}}/>; }
function App(){
  return <Routes>
    <Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
    <Route element={<Protected><Layout/></Protected>}>
      <Route path="/" element={<Dashboard/>}/><Route path="/about" element={<About/>}/>
      <Route path="/leagues" element={<EntityList type="leagues"/>}/><Route path="/leagues/:id" element={<EntityDetail type="leagues"/>}/><Route path="/addLeague" element={<EntityForm type="leagues"/>}/><Route path="/leagues/:id/edit" element={<EntityForm type="leagues" edit/>}/>
      <Route path="/clubs" element={<EntityList type="clubs"/>}/><Route path="/clubs/:id" element={<EntityDetail type="clubs"/>}/><Route path="/addclub" element={<EntityForm type="clubs"/>}/><Route path="/clubs/:id/edit" element={<EntityForm type="clubs" edit/>}/>
      <Route path="/players" element={<EntityList type="players"/>}/><Route path="/players/:id" element={<EntityDetail type="players"/>}/><Route path="/addplayer" element={<EntityForm type="players"/>}/><Route path="/players/:id/edit" element={<EntityForm type="players" edit/>}/>
      <Route path="/matchs" element={<EntityList type="matchs"/>}/><Route path="/matchs/:id" element={<EntityDetail type="matchs"/>}/><Route path="/addMatch" element={<EntityForm type="matchs"/>}/><Route path="/matchs/:id/edit" element={<EntityForm type="matchs" edit/>}/>
      <Route path="/logout" element={<Navigate to="/login"/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
export default App;
