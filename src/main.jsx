import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './Layouts/MainLayout.jsx';
import Register from './Components/Register.jsx';
import Login from './Components/Login.jsx';
import PrivateRoute from './Provider/PrivateRoute.jsx';
import MyRecipes from './Components/MyRecipes.jsx';
import AuthProvider from './Provider/AuthProvider.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        path: 'register', Component: Register
      },
      {
        path: '/login', Component: Login
      },
     {
       path: '/my-recipes', element: <PrivateRoute><MyRecipes></MyRecipes></PrivateRoute>
     }
    ]
  },
]);
  

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <AuthProvider>
        <RouterProvider router={router} />
     </AuthProvider>
  </StrictMode>,
)
