"use client";

import { useState, useEffect } from "react";

export default function App() {
  const API = process.env.NEXT_PUBLIC_API_URL;

  const [page, setPage] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [peliculas, setPeliculas] = useState([]);
  const [nuevoTitulo, setNuevoTitulo] = useState("");
  const [nuevoAnio, setNuevoAnio] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");
    const emailStored = localStorage.getItem("userEmail");

    if (token) {
      setUser({ email: emailStored, role });
      setPage("dashboard");
      cargarPeliculas();
    }
  }, []);

  const cargarPeliculas = async () => {
    try {
      const res = await fetch(`${API}/api/peliculas`);
      const data = await res.json();
      setPeliculas(data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogin = async () => {
    setError("");
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userRole", data.role || "user");
        localStorage.setItem("userEmail", email);

        setUser({ email, role: data.role || "user" });
        setPage("dashboard");
        cargarPeliculas();
      } else {
        setError(data.message || "Credenciales incorrectas");
      }
    } catch (err) {
      setError("Error al conectar con el backend");
    }
  };

  const handleRegister = async () => {
    setError("");
    try {
      const res = await fetch(`${API}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Usuario registrado correctamente");
        setPage("login");
      } else {
        setError(data.message || "Error al registrar");
      }
    } catch (err) {
      setError("Error al conectar con el backend");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    setPage("login");
    setPeliculas([]);
  };

  const agregarPelicula = async () => {
    if (!nuevoTitulo || !nuevoAnio) return;

    try {
      const res = await fetch(`${API}/api/peliculas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          titulo: nuevoTitulo,
          anio: parseInt(nuevoAnio),
        }),
      });

      if (res.ok) {
        setNuevoTitulo("");
        setNuevoAnio("");
        cargarPeliculas();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const pageStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1e3a8a, #9333ea)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  };

  const cardStyle = {
    background: "white",
    padding: "2rem",
    borderRadius: "15px",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  };

  const inputStyle = {
    width: "100%",
    padding: "0.7rem",
    marginBottom: "1rem",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "0.7rem",
    background: "linear-gradient(90deg, #4f46e5, #9333ea)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  };

  if (page === "login" || page === "register") {
    return (
      <div style={pageStyle}>
        <div style={cardStyle}>
          <h2>{page === "login" ? "Iniciar Sesión" : "Registro"}</h2>

          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button
            onClick={page === "login" ? handleLogin : handleRegister}
            style={buttonStyle}
          >
            {page === "login" ? "Ingresar" : "Registrarse"}
          </button>

          <p style={{ marginTop: "1rem" }}>
            {page === "login" ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}{" "}
            <span
              style={{ color: "#4f46e5", cursor: "pointer", fontWeight: "bold" }}
              onClick={() =>
                setPage(page === "login" ? "register" : "login")
              }
            >
              {page === "login" ? "Regístrate" : "Inicia sesión"}
            </span>
          </p>

          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
      </div>
    );
  }

  if (page === "dashboard") {
    return (
      <div style={pageStyle}>
        <div style={{ width: "100%", maxWidth: "1000px" }}>
          <div style={{ ...cardStyle, marginBottom: "20px" }}>
            <h2>Bienvenido, {user.email}</h2>
            <button
              onClick={handleLogout}
              style={{
                ...buttonStyle,
                background: "linear-gradient(90deg, #ef4444, #dc2626)",
              }}
            >
              Cerrar sesión
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "20px",
            }}
          >
            {peliculas.map((p) => (
              <div
                key={p.id}
                style={{
                  background: "white",
                  padding: "1rem",
                  borderRadius: "15px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  textAlign: "center",
                }}
              >
                <h3 style={{ color: "#4f46e5" }}>{p.titulo}</h3>
                <p>Año: {p.anio}</p>
              </div>
            ))}
          </div>

          {user.role === "admin" && (
            <div style={{ ...cardStyle, marginTop: "20px" }}>
              <h3>Agregar Película</h3>
              <input
                placeholder="Título"
                value={nuevoTitulo}
                onChange={(e) => setNuevoTitulo(e.target.value)}
                style={inputStyle}
              />
              <input
                placeholder="Año"
                value={nuevoAnio}
                onChange={(e) => setNuevoAnio(e.target.value)}
                style={inputStyle}
              />
              <button onClick={agregarPelicula} style={buttonStyle}>
                Agregar
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}