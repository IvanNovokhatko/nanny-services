import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBnNs0aROg-7_g-itJ403trHNuNfFIOWcc",
  authDomain: "nannies-services-32867.firebaseapp.com",
  projectId: "nannies-services-32867",
  storageBucket: "nannies-services-32867.firebasestorage.app",
  messagingSenderId: "561160064961",
  appId: "1:561160064961:web:ad3809a2c1035e29ece940",
  measurementId: "G-XCCDLW72YW",
  databaseURL: "https://nannies-services-32867-default-rtdb.europe-west1.firebasedatabase.app",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);