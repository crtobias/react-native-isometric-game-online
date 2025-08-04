import React, { createContext, useState, useContext, useEffect } from 'react';
import { auth, db } from '../firebase/firebase';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendEmailVerification,
    reload,
    getAuth,
} from 'firebase/auth';
import { collection, query, where, getDocs, setDoc, doc , getDoc } from "firebase/firestore";


const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [player,setPlayer]=useState(null)

    const [loading, setLoading] = useState(true); // para manejar el estado inicial
    const [verificationPending, setVerificationPending] = useState(false); // Estado para manejar si la verificación está pendiente
    const [error, setError] = useState(null)


    // Controlar sesión activa
    useEffect(() => {
        if (user && user.emailVerified) {
            // El usuario está autenticado y su correo está verificado
        } else if (user && !user.emailVerified) {
            // El correo no está verificado, puedes manejar la verificación aquí
            setError('Por favor, verifica tu correo antes de iniciar sesión.');
        }
    }, [user]);


    // Registrar usuario
    const register = async (email, password, nickname) => {
        try {
          // Paso 1: chequear nickname
          const playersRef = collection(db, 'players');
          const q = query(playersRef, where("nickname", "==", nickname));
          const querySnapshot = await getDocs(q);
          if (!querySnapshot.empty) throw new Error("Este nickname ya está en uso.");
      
          // Paso 2: crear usuario y autenticarse (en este momento ya está autenticado)
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          const user = userCredential.user;
      
          // Paso 3: crear documento con user.uid (usuario ya autenticado)
          await setDoc(doc(db, 'players', user.uid), {
            uid: user.uid,
            email: user.email,
            createdAt: new Date(),
            nickname: nickname,
            level: 1,
            experience: 0,
          });
      
          // Paso 4: enviar mail y guardar usuario
          await sendVerificationEmail(email);
          setUser(user);
      
        } catch (error) {
          throw error;
        }
      };
      
 

const login = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Verificar si el correo está verificado
        if (!user.emailVerified) {
            throw new Error('Por favor, verifica tu correo antes de iniciar sesión.');
        }

        // Setear usuario en el contexto
        setUser(user);

        // Buscar jugador en Firestore por uid
        const playerRef = doc(db, 'players', user.uid);
        const playerSnap = await getDoc(playerRef);

        if (playerSnap.exists()) {
            setPlayer(playerSnap.data()); // Guardar el documento del jugador
            console.log(playerSnap.data());
            
        } else {
            throw new Error('No se encontró el documento del jugador.');
        }

    } catch (error) {
        throw error;
    }
};



    // Cerrar sesión
    const logout = async () => {
        try {
            await signOut(auth);
            setUser(null);
        } catch (error) {
            throw error;
        }
    };

    // Agregar función para enviar correo de verificación
    const sendVerificationEmail = async (email) => {
        const auth = getAuth();

        try {
            // Obtener el usuario autenticado actual
            const user = auth.currentUser;

            if (!user) {
                throw new Error("No hay un usuario autenticado.");
            }

            // Verificar si el correo no está verificado
            if (user.email !== email || user.emailVerified) {
                throw new Error("Este correo ya está verificado o no corresponde al usuario actual.");
            }

            // Enviar correo de verificación
            await sendEmailVerification(user);
            console.log("Correo de verificación enviado.");

        } catch (error) {
            console.error("Error al enviar correo de verificación: ", error.message);
        }
    };

    return (
        <UserContext.Provider value={{ player,sendVerificationEmail, user, login, register, logout, loading, verificationPending }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
