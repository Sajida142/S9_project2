import { useState } from "react";
import "../styles/common.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    alert(
      username === "admin" && password === "admin"
        ? "Login successful"
        : "Invalid data"
    );
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Welcome</h2>

        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
