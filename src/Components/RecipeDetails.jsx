import React, { useState, useContext } from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import { FaThumbsUp, FaClock, FaUtensils } from "react-icons/fa";
import { BiEdit } from "react-icons/bi";
import { MdDeleteForever } from "react-icons/md";
import { Fade } from "react-awesome-reveal";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const RecipeDetails = () => {
  const recipe = useLoaderData();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const {
    _id,
    image,
    title,
    cuisineType,
    categories,
    preparationTimeMinutes,
    likeCount,
    ingredients,
    instructions,
    email: ownerEmail,
  } = recipe;

  const [countLike, setCountLike] = useState(likeCount || 0);
  const [warning, setWarning] = useState("");

  const handleLikeCount = async () => {
    if (user?.email === ownerEmail) {
      setWarning("You Can't Like Own Recipe");
      setTimeout(() => setWarning(""), 3000);
      return;
    }
    const updatedLikeCount = countLike + 1;
    setCountLike(updatedLikeCount);

    try {
      await fetch(`https://recipe-book-server-navy.vercel.app/recipes/${_id}/likeCount`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ likeCount: updatedLikeCount }),
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteRecipe = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to undo this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://recipe-book-server-navy.vercel.app/recipes/${_id}/${user.email}`, {
          method: "DELETE",
        })
          .then((res) => {
            if (!res.ok) throw new Error("Failed to delete");
            return res.json();
          })
          .then((data) => {
            Swal.fire("Deleted!", data.message, "success").then(() => {
              navigate("/my-recipes");
            });
          })
          .catch(() => {
            Swal.fire("Error!", "Something went wrong.", "error");
          });
      }
    });
  };

  return (
    <section className="min-h-screen py-10 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <title>Recipe Book || Recipe Details</title>

      <Fade triggerOnce>
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-blue-200">
          <div className="relative">
            <img src={image} alt={title} className="w-full h-96 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-8 right-8">
              <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">{title}</h1>
              <div className="flex flex-wrap gap-4 text-white/90">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <FaUtensils className="w-4 h-4" />
                  <span className="text-sm font-medium">{cuisineType}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <FaClock className="w-4 h-4" />
                  <span className="text-sm font-medium">{preparationTimeMinutes} min</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-4">
            {warning && (
              <div className="text-red-600 font-semibold text-center">
                {warning}
              </div>
            )}

            <Fade triggerOnce delay={100}>
              <div className="flex flex-wrap gap-2">
                {categories?.map((category, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </Fade>

            <Fade triggerOnce delay={200}>
              <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200/50">
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                    {countLike} people interested in this recipe
                  </h3>
                  <p className="text-gray-600 font-medium">Join them by showing your appreciation!</p>
                </div>

                <button
                  onClick={handleLikeCount}
                  className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
                >
                  <div className="flex items-center gap-3 relative z-10">
                    <FaThumbsUp className="w-6 h-6" />
                    <span className="text-lg">{countLike}</span>
                  </div>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
              </div>
            </Fade>

            {user?.email === ownerEmail && (
              <Fade triggerOnce delay={250}>
                <div className="flex gap-4">
                  <Link
                    to={`/update-recipe/${_id}`}
                    className="group relative overflow-hidden bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
                  >
                    <div className="flex items-center gap-2 relative z-10">
                      <BiEdit size={20} />
                      <span>Update Recipe</span>
                    </div>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </Link>

                  <button
                    onClick={handleDeleteRecipe}
                    className="group relative overflow-hidden bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
                  >
                    <div className="flex items-center gap-2 relative z-10">
                      <MdDeleteForever size={20} />
                      <span>Delete</span>
                    </div>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </button>
                </div>
              </Fade>
            )}

            <hr className="border-blue-200" />

            <div className="grid lg:grid-cols-2 gap-8">
              <Fade triggerOnce delay={300}>
                <div className="group bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500 border border-blue-200/50">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                      <FaUtensils className="text-white text-xl" />
                    </div>
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      Ingredients
                    </h3>
                  </div>

                  <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                    {ingredients?.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 bg-white/70 rounded-lg hover:bg-white/90 transition duration-300 border border-blue-200/30"
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-700 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Fade>

              <Fade triggerOnce delay={400}>
                <div className="group bg-gradient-to-br from-purple-50 to-pink-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500 border border-purple-200/50">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl">📝</span>
                    </div>
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      Instructions
                    </h3>
                  </div>

                  <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                    {instructions?.map((step, idx) => (
                      <div
                        key={idx}
                        className="flex gap-4 p-4 bg-white/70 rounded-lg hover:bg-white/90 transition duration-300 border border-purple-200/30"
                      >
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {idx + 1}
                        </div>
                        <span className="text-gray-700 font-medium leading-relaxed">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Fade>
            </div>
          </div>
        </div>
      </Fade>
    </section>
  );
};

export default RecipeDetails;
