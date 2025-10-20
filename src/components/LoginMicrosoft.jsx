// src/pages/LoginMicrosoft.jsx
import React from "react";
import { loginWithMicrosoft, logout } from "../services/authService";

export default function LoginMicrosoft() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Inicio de sesión con Microsoft</h1>
      <button
        onClick={loginWithMicrosoft}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Iniciar sesión con Microsoft
      </button>

      <button
        onClick={logout}
        className="mt-4 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
      >
        Cerrar sesión
      </button>
    </div>
  );
}
