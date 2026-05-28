import { useEffect, useState } from "react";
import { theme } from "./theme";
import emailjs from "emailjs-com";

function Dashboard({ setPage }) {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("all");
  const [showCat, setShowCat] = useState(false);
  const [popupImage, setPopupImage] = useState(null);
  const [chatItem, setChatItem] = useState(null);
  const [message, setMessage] = useState("");

  // 🔥 LOAD ITEMS
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("items")) || [];
    setItems(stored);
  }, []);

  // 🔥 MATCH + AUTO EMAIL
  useEffect(() => {
    if (items.length < 2) return;

    console.log("🔍 Checking matches...");

    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];

        const titleA = (a.title || "").toLowerCase();
        const titleB = (b.title || "").toLowerCase();

        const isMatch =
          (titleA.includes(titleB) || titleB.includes(titleA)) &&
          a.category === b.category &&
          a.type !== b.type;

        if (isMatch) {
          console.log("🔥 MATCH FOUND");

          const lostItem = a.type === "lost" ? a : b;
          const foundItem = a.type === "found" ? a : b;

          // ❌ STOP DUPLICATE
          if (lostItem.notified) return;

          emailjs.send(
            "service_xit4w7w",
            "template_utucmca",
            {
              to_email: lostItem.email,
              item_title: lostItem.title,
              user_message: `🎉 MATCH FOUND! Your item "${lostItem.title}" found at ${foundItem.location}`
            },
            "Ka7928zIeXyQtCRqH"
          )
          .then(() => {
            alert("🔔 MATCH FOUND + EMAIL SENT");

            const updated = items.map(item =>
              item === lostItem
                ? { ...item, notified: true, matched: true, emailSent: true }
                : item
            );

            setItems(updated);
            localStorage.setItem("items", JSON.stringify(updated));
          })
          .catch((err) => {
            console.log(err);
            alert("❌ Email failed");
          });

          return;
        }
      }
    }
  }, [items]);

  // UPDATE
  const update = (arr) => {
    setItems(arr);
    localStorage.setItem("items", JSON.stringify(arr));
  };

  // DELETE
  const deleteItem = (i) => {
    const arr = [...items];
    arr.splice(i, 1);
    update(arr);
  };

  // RESOLVE
  const resolveItem = (i) => {
    const arr = [...items];
    arr[i].status = "resolved";
    update(arr);
  };

  // CHAT EMAIL
  const sendMessage = () => {
    if (!message) return;

    emailjs.send(
      "service_xit4w7w",
      "template_utucmca",
      {
        to_email: chatItem.email,
        item_title: chatItem.title,
        user_message: message,
      },
      "Ka7928zIeXyQtCRqH"
    )
    .then(() => {
      alert("📧 Email Sent!");

      const arr = [...items];
      const index = items.findIndex(i => i === chatItem);
      arr[index].emailSent = true;
      update(arr);

      setMessage("");
      setChatItem(null);
    })
    .catch(() => alert("❌ Email Failed"));
  };

  const categories = [
    "Mobile Phone","Laptop","Bag","Keys","Wallet",
    "ID Card","Documents","Electronics","Watch","Books","Others"
  ];

  const filteredItems = items.filter(item => {
    if (filter === "resolved" && item.status !== "resolved") return false;
    if (filter === "unresolved" && item.status === "resolved") return false;
    if (category !== "all" && item.category !== category) return false;
    return true;
  });

  return (
    <div style={theme.bg}>

      <div style={theme.topRight}>
        <button onClick={() => setPage("upload")} style={theme.button}>
          ⬆ Upload
        </button>
      </div>

      <div style={theme.container}>
        <div style={theme.card}>

          <h2 style={theme.heading}>📊 Dashboard</h2>
          <div style={theme.line}></div>

          {/* FILTER */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
            <button style={theme.button} onClick={() => setFilter("all")}>All</button>
            <button style={theme.button} onClick={() => setFilter("resolved")}>Resolved</button>
            <button style={theme.button} onClick={() => setFilter("unresolved")}>Unresolved</button>
          </div>

          {/* CATEGORY */}
          <div style={{ position: "relative", marginBottom: "15px" }}>
            <div
              onClick={() => setShowCat(!showCat)}
              style={{
                ...theme.input,
                background: "#fff",
                color: "#000",
                display: "flex",
                cursor: "pointer"
              }}
            >
              <span style={{ flex: 1 }}>
                {category === "all" ? "All Categories" : category}
              </span>
              <span>▼</span>
            </div>

            {showCat && (
              <div style={{
                position: "absolute",
                width: "100%",
                background: "#fff",
                borderRadius: "8px",
                zIndex: 5
              }}>
                <div onClick={() => {setCategory("all"); setShowCat(false);}} style={{padding:"10px"}}>
                  All Categories
                </div>

                {categories.map((c, i) => (
                  <div key={i}
                    onClick={() => {setCategory(c); setShowCat(false);}}
                    style={{padding:"10px"}
                  }>
                    {c}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ITEMS */}
          {filteredItems.map((item, i) => (
            <div key={i} style={{
              marginTop: "15px",
              padding: "15px",
              borderRadius: "10px",
              background: item.matched
                ? "rgba(34,197,94,0.3)"
                : "rgba(255,255,255,0.1)"
            }}>

              <h3 style={{ color: "#fff" }}>
                {item.title} ({item.type})
              </h3>

              {item.matched && (
                <span style={{
                  background: "#22c55e",
                  padding: "4px 8px",
                  borderRadius: "6px",
                  fontSize: "12px",
                  color: "#000"
                }}>
                  MATCHED
                </span>
              )}

              {item.image && (
                <img
                  src={item.image}
                  alt="item"
                  onClick={() => setPopupImage(item.image)}
                  style={{
                    width: "90px",
                    height: "90px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    cursor: "pointer"
                  }}
                />
              )}

              <p style={{ color: "#ccc" }}>{item.description}</p>
              <p style={{ color: "#22c55e" }}>{item.category}</p>
              <p style={{ color: "#fff" }}>📍 {item.location}</p>
              <p style={{ color: "#aaa" }}>📅 {item.date} | ⏰ {item.time}</p>
              <p style={{ color: "#aaa" }}>📧 {item.email}</p>

              <p style={{ color: "#facc15" }}>
                Status: {item.status || "unresolved"} {item.status === "resolved" && "✔"}
              </p>

              {item.emailSent && (
                <p style={{ color: "#22c55e" }}>📧 Email Sent ✔</p>
              )}

              <div style={{ display: "flex", gap: "10px" }}>
                <button style={theme.button} onClick={() => resolveItem(i)}>✔</button>
                <button style={theme.button} onClick={() => deleteItem(i)}>🗑</button>
                <button style={theme.button} onClick={() => setChatItem(item)}>💬</button>
              </div>

            </div>
          ))}

        </div>
      </div>

      {/* IMAGE POPUP */}
      {popupImage && (
        <div onClick={() => setPopupImage(null)} style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.8)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <img src={popupImage} alt="preview" style={{ maxWidth: "80%" }} />
        </div>
      )}

      {/* CHAT */}
      {chatItem && (
        <div style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "300px",
          background: "#0f172a",
          border: "1px solid #22c55e",
          borderRadius: "10px"
        }}>
          <div style={{ padding: "10px", color: "#fff" }}>
            Chat with {chatItem.email}
          </div>

          <div style={{ display: "flex" }}>
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ flex: 1 }}
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;