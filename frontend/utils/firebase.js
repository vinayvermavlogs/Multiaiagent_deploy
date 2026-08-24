// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortexai-bcf22.firebaseapp.com",
  projectId: "cortexai-bcf22",
  storageBucket: "cortexai-bcf22.firebasestorage.app",
  messagingSenderId: "790202151538",
  appId: "1:790202151538:web:6b83dff86b1ce298aa48eb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()