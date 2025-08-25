"use client"

import { getUser } from "Services/AuthServices";

const { createContext, useState, useContext, useEffect } = require("react");



const AuthContext = createContext();



export default function AuthProvider({ children }) {
  const [user, setUser] = useState();
  const [isLoading, setIsLoading] = useState(true); // شروع با true

  useEffect(() => {
    async function fetchUser() {
      setIsLoading(true);
      try {
        const data = await getUser();
        setUser(data.user);
      } catch (error) {
        console.log(error.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}




export function useAuth() {
    const context = useContext(AuthContext);
    return context;  
}