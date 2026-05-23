import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBI9tAFfKQAX6NzL184x5zUXQPVJttD3A4",
  authDomain: "booknook-d26e9.firebaseapp.com",
  projectId: "booknook-d26e9",
  storageBucket: "booknook-d26e9.firebasestorage.app",
  messagingSenderId: "932154741246",
  appId: "1:932154741246:web:74e317db814ce010f770af",
  measurementId: "G-ZFESJ1Q2WE"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, getDocs, updateDoc, doc, deleteDoc };
