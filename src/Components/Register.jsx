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

    console.log(name, email, password, photo);

    if (!agree) {
      Swal.fire("Please agree to the Privacy Policy.");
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
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="card w-full max-w-sm shadow-2xl bg-blue-100 p-6 my-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-500">
          Create Your Account
        </h2>
        <form onSubmit={handleRegister} className="space-y-4 text-black">
          <div>
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input input-bordered w-full bg-white rounded-full"
              placeholder="Your full name"
              required
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input input-bordered w-full bg-white rounded-full"
              placeholder="Your email"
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
                placeholder="Input Your Password"
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-3 right-5 text-xl cursor-pointer z-1"
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible size={15} />
                ) : (
                  <AiOutlineEye size={15} />
                )}
              </span>
            </div>
          </div>
          <div>
            <label className="label">Photo URL</label>
            <input
              type="text"
              name="photo"
              className="input input-bordered w-full bg-white rounded-full"
              placeholder="Profile Image Link"
              required
            />
          </div>
          <div className="form-control">
            <label className="label cursor-pointer flex items-center gap-2 text-sm text-gray-800">
              <input
                type="checkbox"
                name="privacy"
                required
                className="checkbox checkbox-xs bg-white border-gray-400 text-blue-600"
              />
              <span className="text-gray-600 text-xs">
                Agree with our Terms and Conditions.
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="btn bg-purple-900 text-white rounded-full w-full mt-2"
          >
            <Link to={"/login"}>Register</Link>
          </button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-700">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 font-semibold underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
