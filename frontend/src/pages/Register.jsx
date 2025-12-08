import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", { name, email, password, role });
      alert("Registered");
      nav("/");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };
  return (
    <div className="">
    <form onSubmit={submit} style={{ maxWidth: 400, margin: "auto", padding: 20, border:"2px solid black", borderRadius: 8 }} >
      <h3>Register</h3>
      <input
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
      />
      <br />
      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
      />
      <br />
      <input
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
        type="password"
      />
      <br />
      Role:{" "}
      <select value={role} onChange={(e) => setRole(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
        >
        <option value="employee">Employee</option>
        <option value="manager">Manager</option>
      </select>
      <br />
      <button>Register</button>
    </form>
    </div>
  );
}
