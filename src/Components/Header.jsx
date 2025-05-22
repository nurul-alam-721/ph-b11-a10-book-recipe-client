import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

const Header = () => {
  const { user, signOutUser } = use(AuthContext);
  console.log(user);
  const handleSignOut = () => {
    signOutUser().then(() => {
      Swal.fire({
        title: "You have Successfully Signed Out!",
        icon: "info",
        draggable: true,
      });
    });
  };

  const navLinks = (
    <>
      <NavLink to={"/"}>
        <li className="mr-4">Home</li>
      </NavLink>
      {!user && (
        <>
          <NavLink to={"/register"}>
            <li className="mr-4">Register</li>
          </NavLink>
          <NavLink to={"/login"}>
            <li className="mr-4">Login</li>
          </NavLink>
        </>
      )}
      <NavLink to={"/all-recipes"}>
        <li className="mr-4">All Recipes</li>
      </NavLink>
      <NavLink to={"/add-recipes"}>
        <li className="mr-4">Add Recipes</li>
      </NavLink>
      <NavLink to={"/my-recipes"}>
        <li className="mr-4">My Recipes</li>
      </NavLink>
    </>
  );
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {navLinks}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Recipe Book</a>
          <p className="text-xs"> {user?.email}</p>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{navLinks}</ul>
        </div>
        <div className="navbar-end flex gap-2">
          {user && (
            <button
              onClick={handleSignOut}
              className="px-8 py-2 rounded-full font-semibold text-purple-700 bg-white border-2 border-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:text-white hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-600 hover:to-red-600 transition"
            >
              Sign Out
            </button>
          )}
          {user?.photoURL && (
            <div className="avatar">
              <div className="ring-primary ring-offset-base-100 w-10 rounded-full ring-2 ring-offset-2">
                <Link to={"/profile"}>
                  {" "}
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
