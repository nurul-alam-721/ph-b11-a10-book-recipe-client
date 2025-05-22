import React, { use } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useNavigate, Link } from "react-router-dom"; // Fix router import
import Swal from "sweetalert2";

const Profile = () => {
  const { user, signOutUser } = use(AuthContext);
  const navigate = useNavigate();
  const { displayName, email, photoURL, metadata } = user;
  const createdAt = metadata?.creationTime;

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        Swal.fire({
          title: "You have Successfully Signed Out!",
          icon: "info",
          confirmButtonText: "OK",
        }).then(() => {
          navigate("/login"); // Navigate after user confirms
        });
      })
      .catch((error) => {
        Swal.fire({
          title: "Error",
          text: error.message,
          icon: "error",
        });
      });
  };

  return (
    <div className="flex justify-center items-center my-8 px-4 bg-gradient-to-br from-blue-100 via-purple-100 to-yellow-100 py-10 rounded-2xl">
      <title>BDJobHunt | Profile</title>
      <div className="shadow-xl rounded-2xl border bg-blue-50 border-blue-100 p-8 w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <img
            src={photoURL}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-4 border-primary mb-3"
          />
          <h2 className="text-2xl font-bold text-primary">{displayName}</h2>
          <p className="text-sm text-gray-500">Email: {email}</p>
        </div>

        <div className="border-t-2 text-center border-gray-200 pt-4 text-sm text-gray-700 space-y-2">
          <p><span className="font-semibold">Phone: 01823456789</span></p>
          <p><span className="font-semibold">Address:</span> East NapitKhali, Cox's Bazar</p>
          <p><span className="font-semibold">Member Since:</span> {createdAt && new Date(createdAt).toLocaleString()}</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link to="/update-profile" className="btn border-2  hover:text-black font-semibold rounded-full border-blue-400 px-6 py-2 text-transparent bg-clip-text bg-purple-800 mr-4 w-full">
            Update Profile
          </Link>

          <button
            onClick={handleSignOut}
            className="btn btn-outline btn-primary hover:bg-blue-300 hover:text-black w-full rounded-full"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
