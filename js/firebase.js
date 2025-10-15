// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, onValue } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-mPJz6nDtqHSp-jLwLkLQOa6SJEozVqY",
  authDomain: "school-sports-live.firebaseapp.com",
  projectId: "school-sports-live",
  storageBucket: "school-sports-live.firebasestorage.app",
  messagingSenderId: "1001985343107",
  appId: "1:1001985343107:web:d3392e00a6dccb35b7a5b6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, onValue };