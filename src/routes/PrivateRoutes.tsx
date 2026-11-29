import { Route, Routes, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoutes";

import Cardapiodash from "../pages/dashboard/cardapiodash/cardapiodash";
import Categoriaesub from "../pages/dashboard/categoriasubdash/categoriaesub";

export function PrivateRoutes() {
    return (
        <Routes>
            <Route 
                path="/cardapiodash"
                element={
                    <ProtectedRoute allowedRoles={["admin"]}>
                        <Cardapiodash />
                    </ProtectedRoute>
                }
            />
            <Route 
                path="/categoriaesub"
                element={
                    <ProtectedRoute allowedRoles={["admin"]}>
                        <Categoriaesub />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<Navigate to="/app/cardapiodash" replace />} />
        </Routes>
    )
}