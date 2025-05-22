// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDAJqPH2AhoG_tTNGU_bWdBID9n_gxXl-4",
  authDomain: "recipe-book-600b9.firebaseapp.com",
  projectId: "recipe-book-600b9",
  storageBucket: "recipe-book-600b9.firebasestorage.app",
  messagingSenderId: "435137711261",
  appId: "1:435137711261:web:c8eb845f4278829bf69874"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);