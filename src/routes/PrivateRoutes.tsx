import { Route, Routes, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoutes";

import Cardapiodash from "../pages/dashboard/cardapiodash/cardapiodash";

import Categoriaesub from "../pages/dashboard/categoriasubdash/categoriaesub";

import Cardapio from "../pages/cardapio/cardapio";

export function PrivateRoutes() {
    return (
        <Routes>
            <Route 
                path="/cardapiodash"
                element={
                    <ProtectedRoute allowedRoles={["admin", "user"]}>
                        <Cardapiodash />
                    </ProtectedRoute>
                }
            />
            <Route 
                path="/categoriaesub"
                element={
                    <ProtectedRoute allowedRoles={["admin", "user"]}>
                        <Categoriaesub />
                    </ProtectedRoute>
                }
            />
            <Route 
                path="/cardapio"
                element={
                    <ProtectedRoute allowedRoles={["admin", "user"]}>
                        <Cardapio />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<Navigate to="/app/cardapiodash" replace />} />
        </Routes>
    )
}