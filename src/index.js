import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import Basic from './pages/Basic';
import Framework from './pages/Framework';
import Tips from './pages/Tips';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/Basic",
    element: <Basic />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/Framework",
    element: <Framework />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/Tips",
    element: <Tips />,
    errorElement: <h1>Not Found</h1>,
  }
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router = {router} />
  </React.StrictMode>
);


