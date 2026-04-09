import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCZeLeUaPxYEaGmk5dVFEK7ZALRVtGpAdY",
  authDomain: "inventory-app-c96f1.firebaseapp.com",
  projectId: "inventory-app-c96f1",
  storageBucket: "inventory-app-c96f1.firebasestorage.app",
  messagingSenderId: "993835182240",
  appId: "1:993835182240:web:faaf32ee936d576899c1c5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);