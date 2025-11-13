import React, { useState } from "react";

export const SignUpPage = ({ setIsSignUp }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      if (response.ok) {
        alert("✅ Registration successful! Please log in.");
        setIsSignUp(false);
      } else {
        const msg = await response.text();
        alert(msg || "Registration failed");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Could not connect to backend.");
    }

    setLoading(false);
  };

  return (
    <div id="login-page">
      <form id="login" onSubmit={handleSubmit}>
        <h1 id="logo">KL Bank</h1>
        <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Sign Up</h2>

        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type={showPass ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px" }}>
          <input
            type="checkbox"
            checked={showPass}
            onChange={() => setShowPass(!showPass)}
          />
          <label>Show Password</label>
        </div>

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => setIsSignUp(false)}
          >
            Log In
          </span>
        </p>
      </form>
    </div>
  );
};
