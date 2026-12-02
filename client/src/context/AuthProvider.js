import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({children}){
    const [user, setUser] = useState(null)
    const [isAuth, setIsAuth] = useState(false)
    useEffect(()=>{
        const login = localStorage.getItem("login")
        if (login && localStorage.getItem('accessToken')){
            setUser({login})
            setIsAuth(true)
        }
    }, [])
    useEffect(() => {
        const expireSession = () => { setUser(null); setIsAuth(false) }
        window.addEventListener('auth-expired', expireSession)
        return () => window.removeEventListener('auth-expired', expireSession)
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
