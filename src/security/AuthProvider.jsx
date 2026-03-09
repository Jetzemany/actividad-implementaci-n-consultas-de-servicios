import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import axios from "axios";

function AuthProvider({ children }) {
    const [session, setSession] = useState(null);

    useEffect(() => {
        const savedSession = localStorage.getItem("session");
        if (savedSession) {
            setSession(JSON.parse(savedSession));
        }
    }, []);

    const login = async (username, password) => {
        try {
            const response = await axios.post("https://fakestoreapi.com/auth/login", {
                username: username,
                password: password
            });

            if (response.data.token) {
                const userSession = { username, token: response.data.token };
                setSession(userSession);
                localStorage.setItem("session", JSON.stringify(userSession));
                return true;
            }
        } catch (error) {
            console.error("Error en la autenticación:", error);
            return false; 
        }
    };

    const logout = () => {
        localStorage.removeItem("session");
        setSession(null);
    };

    return (
        <AuthContext.Provider value={{ session, login, logout, isLoggedIn: !!session }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;