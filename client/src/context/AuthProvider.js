import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({children}){
    const [user, setUser] = useState(null)
    const [isAuth, setIsAuth] = useState(false)
    useEffect(()=>{
        const login = localStorage.getItem("login")
        if (login){
            setUser({login})
            setIsAuth(true)
        }
    }, [])


    return(
        <AuthContext.Provider value ={{
                user,
                setUser,
                isAuth,
                setIsAuth
            }}>
            
            {children}
            
        </AuthContext.Provider>
    )

}