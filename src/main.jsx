import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MockAuthProvider } from "./context/MockAuthContext";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <MockAuthProvider>
        <App />
      </MockAuthProvider>
    </BrowserRouter>
  </StrictMode>
);
