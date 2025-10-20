// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD170UDSeordPkFpTnWMdCNpWKxxEq_G8E",
  authDomain: "reactproyis.firebaseapp.com",
  projectId: "reactproyis",
  storageBucket: "reactproyis.appspot.com",
  messagingSenderId: "T444520128561",
  appId: "c4affe60-fbf2-44d1-8a4d-ab07ec5f4b02"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
