import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import {getAnalytics} from 'firebase/analytics'

const firebaseConfig = {
  apiKey: "AIzaSyCG0DddaIXmoPbtk0MyFlPagDlodpBj2wQ",
  authDomain: "job-manager-3b2fa.firebaseapp.com",
  projectId: "job-manager-3b2fa",
  storageBucket: "job-manager-3b2fa.appspot.com",
  messagingSenderId: "481547953962",
  appId: "1:481547953962:web:c8600ab613465be0236053",
  measurementId: "G-78B6PQVJ2N"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
export const auth = getAuth(app)
export const analytics = getAnalytics(app);