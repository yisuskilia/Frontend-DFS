"use client";

import { useState, useEffect } from "react";

export default function App() {
  const [page, setPage] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setUser({ email: localStorage.getItem("userEmail") });
      setPage("dashboard");
    }
  }, []);

  const handleLogin = async () => {
    setError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userEmail", email);
        setUser({ email });
        setPage("dashboard");
      } else {
        setError(data.message || "Error al iniciar sesión");
      }
    } catch (err) {
      setError("Error al conectar con el backend");
    }
  };

  const handleRegister = async () => {
    setError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Usuario creado. Ahora inicia sesión");
        setPage("login");
      } else {
        setError(data.message || "Error al registrar usuario");
      }
    } catch (err) {
      setError("Error al conectar con el backend");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    setUser(null);
    setPage("login");
  };

  if (page === "login") {
    return (
      <div style={{ maxWidth: "400px", margin: "auto", padding: "2rem" }}>
        <h1>Login</h1>
        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "1rem" }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "1rem" }}
        />
        <button onClick={handleLogin} style={{ marginBottom: "1rem" }}>
          Ingresar
        </button>
        <p
          onClick={() => setPage("register")}
          style={{ cursor: "pointer", color: "blue" }}
        >
          ¿No tienes cuenta? Regístrate
        </p>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    );
  }

  if (page === "register") {
    return (
      <div style={{ maxWidth: "400px", margin: "auto", padding: "2rem" }}>
        <h1>Registro</h1>
        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "1rem" }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "1rem" }}
        />
        <button onClick={handleRegister} style={{ marginBottom: "1rem" }}>
          Registrar
        </button>
        <p
          onClick={() => setPage("login")}
          style={{ cursor: "pointer", color: "blue" }}
        >
          ¿Ya tienes cuenta? Inicia sesión
        </p>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    );
  }

  if (page === "dashboard") {
    return (
      <div style={{ maxWidth: "400px", margin: "auto", padding: "2rem" }}>
        <h1>Dashboard</h1>
        <p>Bienvenido, {user?.email}</p>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </div>
    );
  }

  return null;
}