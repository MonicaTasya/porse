// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAVZYQD6u1p0f2hP_L322SenWnbUnxUZgk",
  authDomain: "porsenigama-2025.firebaseapp.com",
  projectId: "porsenigama-2025",
  storageBucket: "porsenigama-2025.appspot.com",
  messagingSenderId: "758909839757",
  appId: "1:758909839757:web:5871deacd4fe895ccdb5c4",
  measurementId: "G-0SFKB0X1XY",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics only on client side
let analytics = null;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

export { app, analytics };
