// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, PhoneAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCspZ-8Dc9ebb39U1y1adurpYDHLDs1BVE",
    authDomain: "sign-up-7fc86.firebaseapp.com",
    projectId: "sign-up-7fc86",
    storageBucket: "sign-up-7fc86.firebasestorage.app",
    messagingSenderId: "518028201384",
    appId: "1:518028201384:web:8d69b1d1b85a9ec75e619d",
    measurementId: "G-HYV4SV47H4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
export const phoneProvider = new PhoneAuthProvider(auth);

export default app;