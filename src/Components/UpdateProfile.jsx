import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";
import { updateProfile } from "firebase/auth";
import { Link } from "react-router";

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
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="card w-full max-w-sm shadow-2xl bg-blue-100 p-6 my-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-500">
          Update Your Profile
        </h2>
        <form onSubmit={handleUpdate} className="space-y-4 text-black">
          <div>
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              defaultValue={user?.displayName || ""}
              className="input input-bordered w-full bg-white rounded-full"
              placeholder="Your full name"
              required
            />
          </div>

          <div>
            <label className="label">Photo URL</label>
            <input
              type="text"
              name="photo"
              defaultValue={user?.photoURL || ""}
              className="input input-bordered w-full bg-white rounded-full"
              placeholder="Profile Image Link"
              required
            />
          </div>

          <button
            type="submit"
            className="btn bg-purple-900 text-white rounded-full w-full mt-2"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
        <button className="btn btn-outline text-black hover:bg-blue-300 mt-3 rounded-full"><Link to={'/profile'}>Back to Profile</Link></button>
      </div>
    </div>
  );
};

export default UpdateProfile;
