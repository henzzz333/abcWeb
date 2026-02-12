import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDvPhfdzXjv6SR9XmEJqkLfWHTKjdywJ58",
  authDomain: "dev-abcweb.firebaseapp.com",
  projectId: "dev-abcweb",
  storageBucket: "dev-abcweb.firebasestorage.app",
  messagingSenderId: "697471511797",
  appId: "1:697471511797:web:e427c998593b5daaa369bc"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
