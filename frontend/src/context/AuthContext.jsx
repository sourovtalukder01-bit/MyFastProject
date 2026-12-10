import { createContext, useState, useCallback,useEffect,useMemo } from "react";

import { loginUser, getCurrentUser, logoutUser } from "../services/authService";



export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {


  const [user, setUser] = useState(null);
  const [isLoading, setLoading] = useState(true);



  const initializeAuth = useCallback(async () => {
    try {
        setLoading(true);
      const currentUser = await getCurrentUser();

      if(!currentUser){
        throw new Error("Invalid user response");
      }


      setUser(currentUser);


    } catch (error) {
         
        setUser(null);
    }finally{
        setLoading(false);
    }
  },[]);


  const login = useCallback(async(data)=>{

    await loginUser(data);

    const response = await  getCurrentUser();

    const currentUser = response?.data?.user;

    if(!currentUser){
        throw new Error("Unable to retrieve authenticated user");
    }

    setUser(currentUser);

    return currentUser;
  },[]);



  const logout = useCallback(async()=>{
    try{
        await logoutUser();
    }finally{
        setUser(null);
    }
  },[]);



  const refreshUser = useCallback(async()=>{

    const response = await getCurrentUser();
    const currentUser = response?.data?.user;


    if(!currentUser){
        setUser(null);
        throw new Error("Unable to retrieve user");
    }

    setUser(currentUser);;

    return currentUser;
  },[]);



  useEffect(()=>{
    const renderCall = async()=>{
        await initializeAuth();
    }
    renderCall();
  },[initializeAuth]);


  const isAuthenticated = Boolean(user);


  const contextValue = useMemo(()=>({
    user,
    isAuthenticated,
    isLoading,

    login,
    logout,
    refreshUser,
  }),[
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    refreshUser
  ]);



  return (
    <AuthContext.Provider value={contextValue} >
        {children}
    </AuthContext.Provider>
  )

  
};
