// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // <-- 1. Importamos la herramienta Firestore

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuf1Bb6fM-M7MJwG3uyqKyFxVBaJGS4bM", // Esta es tu llave, la dejamos igual
  authDomain: "zeter-56995.firebaseapp.com",
  projectId: "zeter-56995",
  storageBucket: "zeter-56995.firebasestorage.app",
  messagingSenderId: "608411590462",
  appId: "1:608411590462:web:d6ae831d92ddc37688166f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); // <-- 2. Preparamos y exportamos la conexión a la base de datos