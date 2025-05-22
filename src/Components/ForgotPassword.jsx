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
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="card w-full max-w-sm shadow-2xl bg-blue-100 p-6">
        <h2 className="text-xl font-bold text-center mb-6 text-blue-500">
          Reset Your Password
        </h2>
        <form onSubmit={handleReset} className="space-y-4 text-black">
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input input-bordered w-full bg-white rounded-full"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn bg-purple-900 rounded-full w-full mt-2">
            Send Reset Link
          </button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-600">
          Remember your password?{" "}
          <Link to="/login" className="text-blue-500 font-semibold underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
