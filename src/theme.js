export const theme = {
  bg: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
  },

  container: {
    maxWidth: "480px",
    margin: "auto",
    padding: "50px 20px",
  },

  card: {
    background: "rgba(255,255,255,0.08)",
    padding: "35px 25px",
    borderRadius: "18px",
    display: "flex",
    flexDirection: "column",
    border: "1px solid rgba(255,255,255,0.4)",
    boxShadow: "0 0 20px rgba(255,255,255,0.1)" // ✨ glow
  },

  heading: {
    color: "#fff",
    fontSize: "30px",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: "10px"
  },

  line: {
    width: "60%",
    height: "2px",
    background: "#22c55e",
    margin: "10px auto 20px auto",
    borderRadius: "10px"
  },

  input: {
    width: "100%",
    padding: "14px 15px",
    marginTop: "15px",
    borderRadius: "12px",
    border: "1px solid #ccc",
    fontSize: "16px",
    boxSizing: "border-box",
    outline: "none"
  },

  button: {
    width: "100%",
    padding: "15px",
    marginTop: "18px",
    borderRadius: "12px",
    border: "none",
    fontSize: "17px",
    cursor: "pointer",
    background: "#22c55e", // ✅ GREEN BUTTON
    color: "#fff",
    fontWeight: "bold"
  },

  topRight: {
    position: "absolute",
    top: "20px",
    right: "20px"
  }
};