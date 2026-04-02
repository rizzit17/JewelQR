import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#16213e",
            color: "#f5f0e8",
            border: "1px solid rgba(201, 168, 76, 0.25)",
          },
          success: {
            iconTheme: {
              primary: "#4ade80",
              secondary: "#16213e",
            },
          },
          error: {
            iconTheme: {
              primary: "#f87171",
              secondary: "#16213e",
            },
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>,
);
