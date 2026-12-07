import React from "react";
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./features/auth/auth.context";
import AppRoutes from "./app.routes";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;