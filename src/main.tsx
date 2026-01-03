import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/globals.css";
import App from "./App";
import { ToastProvider } from "./components/ds05";

function ensureThemeDefault() {
  const root = document.documentElement;
  if (!root.dataset.theme) root.dataset.theme = "dark";
}
ensureThemeDefault();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </React.StrictMode>
);
