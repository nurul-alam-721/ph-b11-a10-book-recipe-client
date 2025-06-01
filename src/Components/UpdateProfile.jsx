import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";
import { updateProfile } from "firebase/auth";
import { Link } from "react-router-dom";

const UpdateProfile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;

    setLoading(true);

    try {
      await updateProfile(user, {
        displayName: name,
        photoURL: photo,
      });

      setUser({ ...user, displayName: name, photoURL: photo });

      Swal.fire("Success!", "Profile updated successfully.", "success");
      form.reset();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-8 font-inter px-4 bg-blue-50">
      <div className="card w-full max-w-md shadow-2xl bg-white p-8 rounded-3xl">
        <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-600">
          Update Your Profile
        </h2>
        <form onSubmit={handleUpdate} className="space-y-6 text-gray-800">
          <input
            type="text"
            name="name"
            required
            placeholder="Your full name"
            defaultValue={user?.displayName || ""}
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <input
            type="text"
            name="photo"
            required
            placeholder="Profile Image Link"
            defaultValue={user?.photoURL || ""}
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-gradient-to-r from-purple-700 to-blue-600 text-white font-bold rounded-full shadow-lg hover:from-purple-800 hover:to-blue-700 transition-all"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
        <div className="mt-6 text-center">
          <Link
            to="/profile"
            className="inline-block px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-100 transition-colors"
          >
            Back to Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;
