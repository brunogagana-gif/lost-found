import { theme } from "./theme";

function Home({ setPage }) {
  return (
    <div style={theme.bg}>
      
      <div style={theme.container}>
        <div style={theme.card}>

          <h2 style={theme.heading}>
            📦 Lost & Found Portal
          </h2>

          <div style={theme.line}></div>

          <p style={{ color: "#fff", textAlign: "center" }}>
            Find your lost items easily 🔍✨
          </p>

          <button style={theme.button} onClick={() => setPage("login")}>
            🔐 Login
          </button>

          <div style={{ textAlign: "center", color: "#fff", marginTop: "15px" }}>
            OR
          </div>

          <button style={theme.button} onClick={() => setPage("signup")}>
            📝 Sign Up
          </button>

        </div>
      </div>
    </div>
  );
}

export default Home;