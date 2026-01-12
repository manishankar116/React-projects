import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA9jA_9uM47DlafHKekeSFf96iW5bweA0Q",
  authDomain: "chat-app-d4793.firebaseapp.com",
  projectId: "chat-app-d4793",
  storageBucket: "chat-app-d4793.appspot.com",
  messagingSenderId: "464985592961",
  appId: "1:464985592961:web:457085a9183a86bf80a980",
  measurementId: "G-GTVZZ7FWBW"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app)
export const auth = getAuth(app)