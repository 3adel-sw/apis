import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppRouter from "./routers/AppRouter";
import App from "./App";
import Home from "./pages/Home";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
      <Route path="/app" element={<App />} />
        <Route path="/" element={<AppRouter />} />
        <Route path="/home" element={<Home />} />

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);