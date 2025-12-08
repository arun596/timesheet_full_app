import React, { useState, useEffect } from "react";
import axios from "axios";

axios.defaults.baseURL = "http://localhost:5000";
axios.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("token");
  if (t) cfg.headers.Authorization = "Bearer " + t;
  return cfg;
});

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user"); // clear stored user info
  window.location.href = "/login";
};

export default function Manager() {
  const [list, setList] = useState([]);
  const [rating, setRating] = useState(5);
  const [current, setCurrent] = useState(null);

  // Get logged-in manager from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const load = async () => {
    try {
      const res = await axios.get("/api/timesheets/all");
      if (Array.isArray(res.data)) {
        setList(res.data);
      } else {
        console.error("Invalid API response:", res.data);
        setList([]);
      }
    } catch (err) {
      console.error("Failed to load timesheets:", err.response?.data || err);
      setList([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const open = (s) => setCurrent(s);

  const submit = async () => {
    try {
      await axios.post("/api/timesheets/rate", { id: current._id, rating });
      alert("Rated");
      setCurrent(null);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "auto", padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Welcome, {user.name || "Manager"}!</h3>
      </div>

      <h4>All Timesheets</h4>
      <ul style={{ border:"2px solid black", borderRadius: 8}}>
        {list.map((s) => (
          <li key={s._id} style={{ marginBottom: 8 }}>
            {s.date} - {s.employee?.name} - {s.hours} hrs - Rated: {s.rating ?? "No"}{" "}
            <button onClick={() => open(s)}>Rate</button>
          </li>
        ))}
      </ul>

      {current && (
        <div style={{ marginTop: 20 }}>
          <h4>
            Rate {current.employee?.name} on {current.date}
          </h4>
          <input
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            style={{ width: 60, marginRight: 10 }}
          />
          <button onClick={submit}>Submit Rating</button>
        </div>
      )}
    </div>
  );
}
