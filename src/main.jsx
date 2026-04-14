import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router';
import { createBrowserRouter } from "react-router";
import Root from './Component/Root/Root.jsx';
import Home from './Component/Home/Home.jsx';
import Mobiles from './Component/Mobiles/Mobiles.jsx';
import Laptops from './Component/Laptops/Laptops.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {index: true, Component: Home},
      {path: 'mobiles', Component: Mobiles},
      {path: 'laptops', Component: Laptops}
    ]
  },

  {
    path: 'app',
    Component: App,
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>

  </StrictMode>,
)
