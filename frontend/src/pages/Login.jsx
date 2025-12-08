import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      // Save token
      localStorage.setItem("token", res.data.token);

    
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login as " + res.data.user.role);

      // Navigate based on role
      if (res.data.user.role === "manager") nav("/manager");
      else nav("/employee");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 400, margin: "auto", padding: 20, border:"2px solid black", borderRadius: 8 }}>
      <h3>Login</h3>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
      />
      <button type="submit" style={{ width: "100%", padding: 10 }}>Login</button>
    </form>
  );
}
