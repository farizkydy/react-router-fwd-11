import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import "./index.css";
import App from "./App.jsx";

// TODO (branch 04): bungkus <App> dengan <QueryClientProvider client={queryClient}>
//   supaya useQuery bisa dipakai. Impor dari "@tanstack/react-query" dan
//   queryClient dari "./lib/queryClient". Lihat HINTS.md → bagian 1.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
