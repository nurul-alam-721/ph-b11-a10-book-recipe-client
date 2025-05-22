import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase.init';

export const AuthContext = createContext();

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const provider = new GoogleAuthProvider();

    const createUser = (email, password) =>{
        return createUserWithEmailAndPassword(auth, email, password);
    }
    
    const loginUser = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password);
    }

    const googleSignIn = () =>{
        return signInWithPopup(auth, provider);
    }
    
    const forgotPassword = (email) =>{
        return sendPasswordResetEmail(auth, email);
    }
    const signOutUser = () =>{
        return signOut(auth, provider);
    }


    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser),
            setLoading(false);
        })
        return ()=>{
            unsubscribe();
        }
    }, []);


    const authData = {
        user,
        setUser,
        createUser,
        loginUser,
        loading,
        setLoading,
        googleSignIn,
        forgotPassword,
        signOutUser
       
    }
    return (
       <AuthContext.Provider value={authData}>
            {children}
       </AuthContext.Provider>
    );
};

export default AuthProvider;