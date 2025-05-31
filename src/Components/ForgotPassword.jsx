import React, { useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const { forgotPassword } = useContext(AuthContext);

  const handleReset = (e) => {
    e.preventDefault();
    forgotPassword(email)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Password Reset Email Sent!",
        });
        setEmail("");
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message,
        });
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-8 bg-blue-50 font-inter px-4">
      <title>Recipe Book || Forgot Password</title>
      <div className="card w-full max-w-xl shadow-2xl bg-white p-8 rounded-3xl">
        <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-600">
          Reset Your Password
        </h2>
        <form onSubmit={handleReset} className="space-y-6 text-gray-800">
          <input
            name="email"
            type="email"
            required
            placeholder="Enter your email"
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            type="submit"
            className="w-full py-3 px-6 bg-gradient-to-r from-purple-700 to-blue-600 text-white font-bold rounded-full shadow-lg hover:from-purple-800 hover:to-blue-700 transition-all"
          >
            Send Reset Link
          </button>
        </form>
        <p className="mt-6 text-center text-gray-600 text-sm">
          Remember your password?{" "}
          <Link to="/login" className="text-blue-600 font-semibold underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
