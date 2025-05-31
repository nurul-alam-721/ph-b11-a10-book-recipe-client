import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { updateProfile } from "firebase/auth";

const Register = () => {
  const { createUser, setUser } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const photo = form.photo.value;
    const agree = form.privacy.checked;

    if (!agree) {
      Swal.fire("Please agree to the Privacy Policy.");
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(password)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Password",
        text: "Password must include at least 1 uppercase, 1 lowercase, 1 digit and be 6+ characters.",
      });
      return;
    }

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateProfile(user, {
          displayName: name,
          photoURL: photo,
        })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            Swal.fire("Success", "Account created successfully!", "success");
            form.reset();
          })
          .catch((error) => {
            Swal.fire("Error", error.message, "error");
          });
      })
      .catch((error) => {
        Swal.fire("Error", error.message, "error");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-8 font-inter px-4">
      <div className="card w-full max-w-md shadow-2xl bg-white p-8 rounded-3xl">
        <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-600">
          Create Your Account
        </h2>
        <form onSubmit={handleRegister} className="space-y-6 text-gray-800">
          <input
            name="name"
            type="text"
            required
            placeholder="Your full name"
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Your email"
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              placeholder="Input Your Password"
              className="input input-bordered w-full pr-10 bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-3 right-5 text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
            </button>
          </div>
          <input
            name="photo"
            type="text"
            required
            placeholder="Profile Image Link"
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <label className="flex items-center gap-2 text-gray-700 text-sm">
            <input
              type="checkbox"
              name="privacy"
              required
              className="checkbox checkbox-xs bg-white border-gray-400 text-blue-600"
            />
            Agree with our Terms and Conditions.
          </label>

          <button
            type="submit"
            className="w-full py-3 px-6 bg-gradient-to-r from-purple-700 to-blue-600 text-white font-bold rounded-full shadow-lg hover:from-purple-800 hover:to-blue-700 transition-all"
          >
            Register
          </button>
        </form>
        <p className="mt-6 text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold underline hover:text-blue-800 transition-colors">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
