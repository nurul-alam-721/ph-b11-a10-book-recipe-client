import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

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
        console.log(result.user);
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
        console.log(result.user);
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
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4 rounded-xl">
      <div className="card w-full max-w-sm shadow-2xl bg-blue-100 p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-500">
          Login to Your Account
        </h2>
        <form onSubmit={handleLoginUser} className="space-y-4 text-black">
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input input-bordered w-full bg-white rounded-full"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="input input-bordered w-full pr-10 bg-white rounded-full"
                placeholder="Enter your password"
                required
              />
              <p className="text-xs text-center underline mt-2 text-blue-400 font-semibold">
                <Link to="/forgot-password">Forgot Your Password?</Link>
              </p>
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-3 right-5 text-xl cursor-pointer"
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible size={15} />
                ) : (
                  <AiOutlineEye size={15} />
                )}
              </span>
            </div>
          </div>
          <button type="submit" className="btn bg-purple-900 rounded-full w-full mt-2">
            Login
          </button>
        </form>
        <div className="divider text-gray-500 before:bg-gray-300 after:bg-gray-300">OR</div>
        <button
          onClick={handleGoogleLogin}
          className="btn bg-gray-300 text-black border-[#e5e5e5] rounded-full w-full"
        >
          Login with Google
        </button>
        <p className="mt-4 text-sm text-center text-gray-600">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-500 font-semibold underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
