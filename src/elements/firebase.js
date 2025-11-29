import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC5NTY-Xkn3-6gJaU-itjQ1k9UTEodfBiQ",
  authDomain: "superchat-b03bb.firebaseapp.com",
  projectId: "superchat-b03bb",
  storageBucket: "superchat-b03bb.firebasestorage.app",
  messagingSenderId: "412099866256",
  appId: "1:412099866256:web:838706d592fbc5e7cc7215",
  measurementId: "G-M25MFK97N5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;