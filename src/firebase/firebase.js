// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "++++",
  authDomain: "++++",
  projectId: "++++",
  storageBucket: "++++",
  messagingSenderId: "++++",
  appId: "++++",
  measurementId: "++++"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const rtdb = getDatabase(app); 

export { auth, db, storage,rtdb };
