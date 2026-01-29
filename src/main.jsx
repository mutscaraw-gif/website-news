import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Beranda from "./components/Beranda.jsx";
import Products from "./components/Products.jsx";
import ProductsDetail from "./components/ProductsDetail.jsx";
import "./index.css";
import Favorite from "./components/Favorite.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
  <Navbar />
    <Routes>
      <Route path="/" element={<Beranda />} />
      <Route path="/berita" element={<Products />} />
      <Route path="/favorite" element={<Favorite />} />
      <Route path="/berita_detail/:id" element={<ProductsDetail />} />
    </Routes>
  </BrowserRouter>,
);
