import { useContext, useState } from "react";
import { AuthContext } from "../auth.context";

import {
    login,
    register,
    logout,
    getMe,
} from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);

    const {
        user,
        setUser,
        loading,
        setLoading,
    } = context;

    const [authError, setAuthError] = useState("");

    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        setAuthError("");

        try {
            const data = await login({ email, password });

            setUser(data.user);
            return true;

        } catch (err) {
            setAuthError(
                err.response?.data?.message ||
                "Invalid email or password."
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({
        username,
        email,
        password,
    }) => {
        setLoading(true);
        setAuthError("");

        try {
            const data = await register({
                username,
                email,
                password,
            });

            setUser(data.user);
            return true;

        } catch (err) {
            setAuthError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );

            return false;

        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);

        try {
            await logout();
        } catch (err) {
            console.log("Logout error:", err);
        } finally {
            setUser(null);
            setLoading(false);
        }
    };

    const handleGetMe = async () => {
        setLoading(true);

        try {
            const data = await getMe();
            setUser(data.user);
        } catch (err) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    return {
        user,
        loading,
        authError,
        setAuthError,
        handleLogin,
        handleRegister,
        handleLogout,
        handleGetMe,
    };
};