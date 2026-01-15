import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ProductsPage from "./components/ProductsPage.jsx";
import NotFoundPage from "./components/NotFoundPage.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import About from "./components/About.jsx";
import Layout from "./components/Layout.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    element: <Layout />, //ALWAYS RENDER THIS
    children: [ //RENDER ONLY IF CORRECT PATH
      { path: "/", element: <App /> },
      { path: "/products", element: <ProductsPage /> },
      { path: "/products/:id", element: <ProductDetail /> },
      { path: "/about", element: <About /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
