import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainLayout from "./Layouts/MainLayout.jsx";
import Register from "./Components/Register.jsx";
import Login from "./Components/Login.jsx";
import MyRecipes from "./Components/MyRecipes.jsx";
import AddRecipe from "./Components/AddRecipe.jsx";
import ForgotPassword from "./Components/ForgotPassword.jsx";
import PrivateRoute from "./Provider/PrivateRoute.jsx";
import AuthProvider from "./Provider/AuthProvider.jsx";
import Home from "./Layouts/Home.jsx";
import AllRecipes from "./Components/AllRecipes.jsx";
import UpdateProfile from "./Components/UpdateProfile.jsx";
import Profile from "./Pages/Profile.jsx";
import RecipeDetails from "./Components/RecipeDetails.jsx";
import TopRecipes from "./Components/TopRecipes.jsx";
import MyRecipesDetails from "./Components/MyRecipesDetails.jsx";
import Error from "./Pages/Error.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        loader: () =>
          fetch("https://recipe-book-server-navy.vercel.app/recipes/top").then((res) =>
            res.json()
          ),
        element: <Home />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "top-recipes",
        element: <TopRecipes />,
      },
      {
        path: "all-recipes",
        loader: () =>
          fetch("https://recipe-book-server-navy.vercel.app/recipes").then((res) =>
            res.json()
          ),
        element: <AllRecipes />,
      },
      {
        path: "recipes/:id",
        loader: ({ params }) =>
          fetch(`https://recipe-book-server-navy.vercel.app/recipes/${params.id}`).then((res) =>
            res.json()
          ),
        element: <RecipeDetails />,
      },
      {
        path: "my-recipes",
        element: (
          <PrivateRoute>
            <MyRecipes />
          </PrivateRoute>
        ),
      },
      {
        path: "my-recipes/:email",
        loader: ({ params }) =>
          fetch(`https://recipe-book-server-navy.vercel.app/recipes/${params.email}`).then((res) =>
            res.json()
          ),
        element: (
          <PrivateRoute>
            <MyRecipesDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "add-recipe",
        element: (
          <PrivateRoute>
            <AddRecipe />
          </PrivateRoute>
        ),
      },
      {
        path: "update-recipe/:id",
        loader: ({ params }) =>
          fetch(`https://recipe-book-server-navy.vercel.app/recipes/${params.id}`).then((res) =>
            res.json()
          ),
        element: (
          <PrivateRoute>
           <MyRecipesDetails></MyRecipesDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "update-profile",
        element: (
          <PrivateRoute>
            <UpdateProfile />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/*",
    element: <Error />,
  },
]);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
