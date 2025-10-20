// src/services/authService.js
import { auth } from "../firebase/config";
import { OAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Proveedor de Microsoft
const microsoftProvider = new OAuthProvider("microsoft.com");

export const loginWithMicrosoft = async () => {
  try {
    const result = await signInWithPopup(auth, microsoftProvider);
    const user = result.user;
    console.log("Usuario autenticado:", user);
    return user;
  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    throw error;
  }
};

export const logout = async () => {
  await signOut(auth);
  console.log("Sesión cerrada");
};
