import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { createContext, useState } from "react";
import auth from "../firebase/firebase.config";
import { useEffect } from "react";
import useAxiosPublic from "../customHook/useAxiosPublic";
const provider = new GoogleAuthProvider();
export const AuthContext=createContext(null)
const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null)
    const[loading,setLoading]=useState(true)
    const axiosPublic=useAxiosPublic()
    const createUser=(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const updateMyProfile=(name,photo)=>{
        setLoading(true)
        return updateProfile(auth.currentUser, {
  displayName: name, photoURL:photo
})
    }
    const login=(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }
    const loginWithGoogle=()=>{
        setLoading(true)
        return signInWithPopup(auth, provider)
    }
    const logOut=()=>{
        setLoading(true)
        return signOut(auth)
    }
    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth, (currentUser) => {
 setUser(currentUser)
 if(currentUser){
    const userInfo={email:currentUser?.email}
    axiosPublic.post('/jwt',userInfo)
    .then(res=>{
        console.log( 'Json Web Token',res.data)
        if(res.data.token){
            localStorage.setItem('access-token',res.data.token)
             setLoading(false)
        }
    })
 }else{
    localStorage.removeItem('access-token')
     setLoading(false)
 }

});
return()=>{
    return unsubscribe()
}
    },[axiosPublic])
    const authInfo={createUser,updateMyProfile,login,loginWithGoogle,user,logOut,loading}
    return (
        <div>
            <AuthContext.Provider value={authInfo}>
            {children}
            </AuthContext.Provider>
        </div>
    );
};

export default AuthProvider;