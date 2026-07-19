import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA8yHD6tgVqk0ZorYJQzJacGrrYXnePYzg",
  authDomain: "task-manager-b6590.firebaseapp.com",
  projectId: "task-manager-b6590",
  storageBucket: "task-manager-b6590.firebasestorage.app",
  messagingSenderId: "990083013459",
  appId: "1:990083013459:web:94fa010106b9e3f2ca9fa6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);