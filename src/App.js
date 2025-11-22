import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import ProductListPage from "./pages/ProductListPage";
import ViewProductPage from "./pages/ViewProductPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root "/" now shows RegisterPage */}
        <Route path="/" element={<RegisterPage />} />

        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/product/:id" element={<ViewProductPage />} />

        {/* Optional: catch-all for 404 */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}