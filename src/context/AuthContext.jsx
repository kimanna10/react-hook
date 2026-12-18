import { createContext, useContext, useState } from "react";

export const AuthContext = createContext()

// email = admin@gmail.com
// password = 12345

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    const login = (email, password) => {
        if (email === "admin@gmail.com" && password === "12345") {
            setUser({
                id: 1,
                name: "Admin",
                email: email
            })
            return true;
        }
        return false
    }

    const logout = () => {
        setUser(null)
    }


    return (
        <AuthContext.Provider value={{ user, login, logout, isLogin: !!user }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}

