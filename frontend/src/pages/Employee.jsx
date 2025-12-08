import React, { useState, useEffect } from "react";
import axios from "axios";

axios.defaults.baseURL = "/";
axios.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("token");
  if (t) cfg.headers.Authorization = "Bearer " + t;
  return cfg;
});

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user"); // <-- remove stored user
  window.location.href = "/login";
};

export default function Employee() {
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState("");
  const [hours, setHours] = useState(8);
  const [list, setList] = useState([]);

  // Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const load = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/timesheets/my");
      setList(res.data || []);
    } catch (err) {
      console.error("Failed to load timesheets:", err.response?.data || err);
      setList([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/timesheets/add", { date, tasks, hours });
      alert("Saved");
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20, background: "#fff", borderRadius: 8, boxShadow: "0px 2px 8px rgba(0,0,0,0.1)" }}>
      <h3>Welcome, {user.name || "Employee"}!</h3>

      <form onSubmit={submit} style={{ marginTop: 20 }}>
        <input
          value={date}
          onChange={(e) => setDate(e.target.value)}
          placeholder="YYYY-MM-DD"
          style={{ width: "100%", marginBottom: 10 }}
        />
        <textarea
          value={tasks}
          onChange={(e) => setTasks(e.target.value)}
          placeholder="Tasks"
          style={{ width: "100%", marginBottom: 10 }}
        />
        <input
          type="number"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />
        <button type="submit">Save Timesheet</button>
      </form>

      <hr />

      <h4>My Timesheets</h4>
      <ul>
        {list.map((s) => (
          <li key={s._id}>
            {s.date} - {s.hours} hrs -  Rated: {s.rating ?? "No"}
          </li>
        ))}
      </ul>
    </div>
  );
}
