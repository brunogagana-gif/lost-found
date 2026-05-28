import { useState } from "react";
import { theme } from "./theme";

function Upload({ setPage }) {
  const [data, setData] = useState({
    type: "lost"
  });

  const [showCat, setShowCat] = useState(false);

  const handle = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setData({ ...data, image: reader.result });
    };

    reader.readAsDataURL(file);
  };

  const submit = () => {
    if (!data.title || !data.location || !data.email) {
      alert("Fill all fields");
      return;
    }

    const old = JSON.parse(localStorage.getItem("items")) || [];
    const newItems = [...old, { ...data, status: "unresolved" }];

    localStorage.setItem("items", JSON.stringify(newItems));

    alert("✅ Item Uploaded");
    setPage("dashboard");
  };

  const categories = [
    "Mobile Phone",
    "Laptop",
    "Bag",
    "Keys",
    "Wallet",
    "ID Card",
    "Documents",
    "Electronics",
    "Watch",
    "Books",
    "Others"
  ];

  return (
    <div style={theme.bg}>

      {/* DASHBOARD BUTTON */}
      <div style={theme.topRight}>
        <button onClick={() => setPage("dashboard")} style={theme.button}>
          📊 Dashboard
        </button>
      </div>

      <div style={theme.container}>
        <div style={theme.card}>

          <h2 style={theme.heading}>📦 Upload Item</h2>
          <div style={theme.line}></div>

          {/* ✅ EXACT LOST / FOUND LIKE YOUR IMAGE */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "20px"
          }}>

            {/* 🔴 LOST */}
            <div
              onClick={() => setData({ ...data, type: "lost" })}
              style={{
                flex: 1,
                padding: "15px",
                borderRadius: "12px",
                textAlign: "center",
                cursor: "pointer",
                background: data.type === "lost" ? "#ef4444" : "#1e293b",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px"
              }}
            >
              <span style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                border: "2px solid #fff",
                background: data.type === "lost" ? "#fff" : "transparent"
              }}></span>

              Lost
            </div>

            {/* 🟢 FOUND */}
            <div
              onClick={() => setData({ ...data, type: "found" })}
              style={{
                flex: 1,
                padding: "15px",
                borderRadius: "12px",
                textAlign: "center",
                cursor: "pointer",
                background: data.type === "found" ? "#22c55e" : "transparent",
                color: data.type === "found" ? "#fff" : "#22c55e",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                border: data.type === "found" ? "none" : "2px solid #22c55e"
              }}
            >
              <span style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                border: "2px solid #22c55e",
                background: data.type === "found" ? "#fff" : "transparent"
              }}></span>

              Found
            </div>

          </div>

          {/* INPUTS */}
          <input name="title" placeholder="Item Title (e.g. iPhone 13)" onChange={handle} style={theme.input}/>
          <input name="description" placeholder="Description" onChange={handle} style={theme.input}/>

          {/* CATEGORY */}
          <div style={{ position: "relative" }}>
            <div
              onClick={() => setShowCat(!showCat)}
              style={{
                ...theme.input,
                background: "#fff",
                color: "#000",
                display: "flex",
                alignItems: "center",
                cursor: "pointer"
              }}
            >
              <span style={{ flex: 1 }}>
                {data.category || "Select Category"}
              </span>
              <span>▼</span>
            </div>

            {showCat && (
              <div style={{
                position: "absolute",
                width: "100%",
                background: "#fff",
                borderRadius: "8px",
                marginTop: "5px",
                zIndex: 5
              }}>
                {categories.map((c, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setData({ ...data, category: c });
                      setShowCat(false);
                    }}
                    style={{
                      padding: "10px",
                      color: "#000",
                      cursor: "pointer"
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>
            )}
          </div>

          <input name="location" placeholder="Location" onChange={handle} style={theme.input}/>
          <input type="date" name="date" onChange={handle} style={theme.input}/>
          <input type="time" name="time" onChange={handle} style={theme.input}/>
          <input name="email" placeholder="Your Email" onChange={handle} style={theme.input}/>

          {/* SMALL FILE INPUT */}
          <input
            type="file"
            onChange={handleImage}
            style={{
              ...theme.input,
              background: "#fff",
              color: "#000"
            }}
          />

          {/* SUBMIT */}
          <button onClick={submit} style={theme.button}>
            🚀 Submit
          </button>

        </div>
      </div>
    </div>
  );
}

export default Upload;