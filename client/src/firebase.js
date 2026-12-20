// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth, GoogleAuthProvider} from "firebase/auth"

// Your web app's Firebase configuration


const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "buildit-da38a.firebaseapp.com",
  projectId: "buildit-da38a",
  storageBucket: "buildit-da38a.firebasestorage.app",
  messagingSenderId: "752277116542",
  appId: "1:752277116542:web:af71e40ad60d1b28852a2f"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app)
const provider=new GoogleAuthProvider()

export {auth,provider}
