import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login, user } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (!success) setError("Invalid credentials");
    else setError("");
  };

  if (user) {
    return (
      <div className="mt-28 text-center text-choco">
        <h2 className="text-2xl font-bold mb-2">Welcome, {user.name}!</h2>
        <p>You are logged in. You can now checkout desserts.</p>
      </div>
    );
  }

  return (
    <div
      id="login"
      className="max-w-md mx-auto mt-28 p-6 bg-white/30 backdrop-blur-md rounded-xl shadow-lg"
    >
      <h2 className="text-2xl font-bold text-choco mb-4 text-center">Login</h2>
      <form onSubmit={handleLogin} className="flex flex-col space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="p-2 rounded border border-choco/30"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 rounded border border-choco/30"
          required
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          className="bg-pastelPink text-white py-2 rounded-lg hover:bg-lavender transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
