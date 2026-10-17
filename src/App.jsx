import { useState } from "react";
import Register from "./Register.jsx";
import Login from "./Login.jsx";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("register");
  const [message, setMessage] = useState("");

  function finishRegistration() {
    setMessage("Registration form submitted. You can now try signing in.");
    setPage("login");
  }

  return page === "register" ? (
    <Register
      onRegistered={finishRegistration}
      onGoToLogin={() => {
        setMessage("");
        setPage("login");
      }}
    />
  ) : (
    <Login
      message={message}
      onGoToRegister={() => {
        setMessage("");
        setPage("register");
      }}
    />
  );
}