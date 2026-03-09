import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Home</h1>
      <p>homepage.</p>
      <Link to="/login">Login</Link>
    </div>
  );
}
