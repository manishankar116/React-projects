import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'
import {getStorage} from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyB65tLZOJIgR_F-DEWbHXeBT4uIT4qXOFM",
  authDomain: "portfolio-afa6a.firebaseapp.com",
  projectId: "portfolio-afa6a",
  storageBucket: "portfolio-afa6a.appspot.com",
  messagingSenderId: "398423940050",
  appId: "1:398423940050:web:7c6cb77c2abc2b40c6860b",
  measurementId: "G-NE2Y1C2K3S"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const storage = getStorage(app)
