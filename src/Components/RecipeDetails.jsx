import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";
import { FaThumbsUp } from "react-icons/fa";

const RecipeDetails = () => {
  const recipe = useLoaderData();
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
  } = recipe;

  const [countLike, setCountLike] = useState(likeCount || 0);

  const handleLikeCount = async () => {
    const updatedLikeCount = countLike + 1;
    setCountLike(updatedLikeCount);

    try {
      await fetch(`http://localhost:5000/recipes/${_id}/likeCount`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ likeCount: updatedLikeCount }),
      });
    } catch (err) {
      console.error("Error updating like count:", err);
    }
  };

  return (
    <section className="min-h-screen py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-200">
        <img
          src={image}
          alt={title}
          className="w-full h-80 object-cover rounded-t-3xl"
        />

        <div className="p-8 space-y-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-green-600 font-semibold text-xl mb-2">
                {countLike} people interested in this recipe.
              </h3>
              <h1 className="text-3xl font-bold text-blue-700">{title}</h1>
              <p className="text-sm text-gray-500 mt-1">
                <span className="font-medium text-blue-500">Cuisine:</span>{" "}
                {cuisineType} <br />
                <span className="font-medium text-blue-500">
                  Time Needed for Preparation:
                </span>{" "}
                {preparationTimeMinutes} min
              </p>
              <p className="text-sm text-gray-500">
                <span className="font-medium text-blue-500">Categories:</span>{" "}
                {categories?.join(", ")}
              </p>
            </div>

            <div
              onClick={handleLikeCount}
              className="flex items-center gap-2 text-blue-600 font-semibold bg-blue-100 px-3 py-1 rounded-full hover:bg-blue-200 transition cursor-pointer"
            >
              <FaThumbsUp className="w-5 h-5" />
              <span>{countLike}</span>
            </div>
          </div>

          <hr className="border-blue-200" />

          <div className="w-full flex flex-col lg:flex-row gap-8">
            <div className="flex-1 bg-blue-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">
                Ingredients
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-800">
                {ingredients?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex-1 bg-blue-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">
                Instructions
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-800 max-h-80 overflow-y-auto pr-2">
                {instructions?.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecipeDetails;
