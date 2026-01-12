import { initializeApp } from "firebase/app";
import 'firebase/firestore';
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDUThvslJF-CSzUY8t2fW2HIuzs6o0C_aQ",
  authDomain: "to-do-2597c.firebaseapp.com",
  projectId: "to-do-2597c",
  storageBucket: "to-do-2597c.appspot.com",
  messagingSenderId: "810036422044",
  appId: "1:810036422044:web:27fce03479269d382e5459"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
