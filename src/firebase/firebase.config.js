//DC: Do not send firebase config to repo


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCSOjLTiX1RRzTJiQBlzU3R-EdWm5Sx5iQ",
  authDomain: "fir-authentication-fb0cb.firebaseapp.com",
  projectId: "fir-authentication-fb0cb",
  storageBucket: "fir-authentication-fb0cb.firebasestorage.app",
  messagingSenderId: "241561875919",
  appId: "1:241561875919:web:003e4b90513cb6124b8eba"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);