import { useState } from "react";
import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";
import Upload from "./Upload";
import Dashboard from "./Dashboard";

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      {page === "home" && <Home setPage={setPage} />}
      {page === "login" && <Login setPage={setPage} />}
      {page === "signup" && <Signup setPage={setPage} />}
      {page === "upload" && <Upload setPage={setPage} />}
      {page === "dashboard" && <Dashboard setPage={setPage} />}
    </>
  );
}

export default App;