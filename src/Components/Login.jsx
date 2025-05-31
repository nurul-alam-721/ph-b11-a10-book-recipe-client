import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const { loginUser, googleSignIn, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const from = location.state?.from?.pathname || "/";

  const handleLoginUser = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    loginUser(email, password)
      .then((result) => {
        setUser(result.user);
        Swal.fire("Success", "Logged in!", "success");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message,
        });
      });
  };

  const handleGoogleLogin = () => {
    googleSignIn()
      .then((result) => {
        setUser(result.user);
        Swal.fire("Success", "Logged in with Google!", "success");
        navigate(from, { replace: true });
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
    <div className="min-h-screen flex items-center justify-center py-8 font-inter px-4">
      <div className="card w-full max-w-md shadow-2xl bg-white p-8 rounded-3xl">
        <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-600">
          Login to Your Account
        </h2>
        <form onSubmit={handleLoginUser} className="space-y-6 text-gray-800">
          <input
            name="email"
            type="email"
            required
            placeholder="Your email"
            autoComplete="email"
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              placeholder="Input Your Password"
              autoComplete="current-password"
              className="input input-bordered w-full pr-10 bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-3 right-5 text-gray-500 hover:text-gray-700 transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <AiOutlineEyeInvisible size={20} />
              ) : (
                <AiOutlineEye size={20} />
              )}
            </button>
          </div>
          <p className="mt-2 text-xs text-blue-600 font-semibold text-right underline hover:text-blue-800 transition-colors cursor-pointer">
            <Link to="/forgot-password">Forgot Your Password?</Link>
          </p>
          <button
            type="submit"
            className="w-full py-3 px-6 bg-gradient-to-r from-purple-700 to-blue-600 text-white font-bold rounded-full shadow-lg hover:from-purple-800 hover:to-blue-700 transition-all"
          >
            Login
          </button>
        </form>
        <div className="divider text-gray-500 font-semibold my-6">OR</div>
        <button
          onClick={handleGoogleLogin}
          className="w-full py-3 px-6 bg-white border border-gray-300 rounded-full shadow-md flex items-center justify-center gap-3 text-gray-800 font-semibold hover:bg-gray-100 transition-all"
          aria-label="Login with Google"
        >
          <FcGoogle size={24} />
          <span>Login with Google</span>
        </button>
        <p className="mt-8 text-center text-gray-600 text-sm">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-semibold underline hover:text-blue-800 transition-colors"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
