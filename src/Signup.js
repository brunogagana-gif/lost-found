import { useState } from "react";
import { theme } from "./theme";

function Signup({ setPage }) {
  const [data, setData] = useState({});

  const handle = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const signup = () => {
    if (!data.email || !data.password) {
      alert("Fill all fields");
      return;
    }

    alert("Account created ✅");
    setPage("login");
  };

  return (
    <div style={theme.bg}>

      <div style={theme.topRight}>
        <button style={theme.button} onClick={() => setPage("home")}>
          ⬅ Back
        </button>
      </div>

      <div style={theme.container}>
        <div style={theme.card}>

          <h2 style={theme.heading}>📝 Sign Up</h2>
          <div style={theme.line}></div>

          <input name="name" placeholder="Name" onChange={handle} style={theme.input}/>
          <input name="email" placeholder="Email" onChange={handle} style={theme.input}/>
          <input name="password" type="password" placeholder="Password" onChange={handle} style={theme.input}/>

          <button style={theme.button} onClick={signup}>
            🎉 Create Account
          </button>

          {/* ✅ FIXED SPACING */}
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <button
              onClick={()=>setPage("login")}
              style={{
                background: "transparent",
                color: "#22c55e",
                border: "none",
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: "bold"
              }}
            >
              Already have account?
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Signup;