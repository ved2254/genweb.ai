// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth, GoogleAuthProvider} from "firebase/auth"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "genwebai-c0c6a.firebaseapp.com",
  projectId: "genwebai-c0c6a",
  storageBucket: "genwebai-c0c6a.firebasestorage.app",
  messagingSenderId: "147536178889",
  appId: "1:147536178889:web:e6383ead8074a8f15d2718"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider()

export {auth , provider} 