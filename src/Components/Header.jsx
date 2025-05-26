import React, { useEffect, useState, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { BiMoon } from "react-icons/bi";
import { MdLightMode } from "react-icons/md";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

const Header = () => {
  const { user, signOutUser } = useContext(AuthContext);

  // Simplified Theme Toggle logic
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === "light" ? "dark" : "light"));

  const handleSignOut = () => {
    signOutUser().then(() => {
      Swal.fire({
        title: "You have Successfully Signed Out!",
        icon: "info",
        draggable: true,
      });
    });
  };

 const linkClass = ({ isActive }) =>
  `px-6 py-2 rounded-full inline-block text-center transition font-medium ${
    isActive
      ? "bg-blue-600 text-white"
      : theme === "dark"
      ? "text-white hover:text-blue-400"
      : "text-gray-800 hover:text-blue-600"
  }`;


  const navLinks = (
    <>
      <NavLink to="/" className={linkClass}>Home</NavLink>
      {!user && (
        <>
          <NavLink to="/register" className={linkClass}>Register</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>
        </>
      )}
      <NavLink to="/all-recipes" className={linkClass}>All Recipes</NavLink>
      <NavLink to="/add-recipe" className={linkClass}>Add Recipe</NavLink>
      <NavLink to="/my-recipes" className={linkClass}>My Recipes</NavLink>
    </>
  );

  return (
    <div className="px-4">
      <div className="navbar shadow-sm mx-auto">
        {/* Navbar Start */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-white dark:bg-gray-800 rounded-box z-10 mt-3 w-52 p-2 shadow text-gray-800 dark:text-white space-y-2"
            >
              {navLinks}
            </ul>
          </div>
          <Link to="/" className="flex items-center space-x-2 group">
            <img src="https://i.ibb.co/3ZQ9FDM/recipe-book.png" alt="Logo" className="w-10 h-10 rounded-full" />
            <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-transparent bg-clip-text group-hover:from-purple-700 group-hover:to-cyan-600 transition">
              RecipeBook
            </h1>
          </Link>
          <p className="text-xs text-gray-600 dark:text-gray-300">{user?.email}</p>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden lg:flex">
          <div className="flex items-center gap-2">{navLinks}</div>
        </div>

        {/* Navbar End */}
        <div className="navbar-end flex gap-2 items-center">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full transition-colors duration-300"
          >
            {theme === "light" ? (
              <BiMoon size={30} className="text-gray-800" />
            ) : (
              <MdLightMode size={30} className="text-yellow-400" />
            )}
          </button>

          {user && (
            <button
              onClick={handleSignOut}
              className="px-6 py-2 rounded-full font-semibold text-white bg-blue-600 hover:bg-blue-700 transition"
            >
              <Link to="/login">Sign Out</Link>
            </button>
          )}

          {user?.photoURL && (
            <div className="avatar">
              <div className="ring-primary ring-offset-base-100 w-10 rounded-full ring-2 ring-offset-2">
                <Link to="/profile">
                  <img src={user.photoURL} alt="User Avatar" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
