import { useState } from "react";
import { theme } from "./theme";

function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    if (!email || !pass) {
      alert("Enter details");
      return;
    }
    setPage("upload");
  };

  const handleForgot = () => {
    if (!email) {
      alert("⚠️ Enter your email first");
      return;
    }
    alert("📧 Password reset link sent to " + email);
  };

  return (
    <div style={theme.bg}>

      {/* 🔙 BACK BUTTON RIGHT */}
      <div style={theme.topRight}>
        <button style={theme.button} onClick={() => setPage("home")}>
          ⬅ Back
        </button>
      </div>

      <div style={theme.container}>
        <div style={theme.card}>

          {/* 🔥 HEADING */}
          <h2 style={theme.heading}>🔐 Login</h2>
          <div style={theme.line}></div>

          {/* EMAIL */}
          <input
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            style={theme.input}
          />

          {/* PASSWORD */}
          <div style={{ position: "relative" }}>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              onChange={(e) => setPass(e.target.value)}
              style={{ ...theme.input, paddingRight: "45px" }}
            />

            <span
              onClick={() => setShowPass(!showPass)}
              style={{
                position: "absolute",
                right: "15px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer"
              }}
            >
              {showPass ? "🙈" : "👁️"}
            </span>
          </div>

          {/* LOGIN BUTTON */}
          <button style={theme.button} onClick={handleLogin}>
            🚀 Login
          </button>

          {/* 🔥 CLEAN SPACING SECTION */}
          <div style={{ marginTop: "20px", textAlign: "center" }}>

            <button
              onClick={handleForgot}
              style={{
                background: "transparent",
                color: "#fff",
                border: "none",
                textDecoration: "underline",
                cursor: "pointer",
                fontSize: "14px",
                display: "block",
                margin: "0 auto"
              }}
            >
              Forgot Password?
            </button>

            <button
              onClick={() => setPage("signup")}
              style={{
                marginTop: "15px",
                background: "transparent",
                color: "#22c55e",
                border: "none",
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: "bold"
              }}
            >
              Create Account
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;