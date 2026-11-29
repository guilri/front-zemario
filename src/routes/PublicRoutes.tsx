import { Route, Routes, Navigate } from "react-router-dom";
import { Login } from "../pages/login/login";
import Cardapio from "../pages/cardapio/cardapio";


export function PublicRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Cardapio/>}/>
            <Route path="/cardapio" element={<Cardapio/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/*" element={<Navigate to="/" replace />}/>               
        </Routes>
    )
}