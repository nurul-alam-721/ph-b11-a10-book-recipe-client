import React, { useContext } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";

const AddRecipe = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmitRecipe = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const ingredients = data.ingredients.split(",").map((item) => item.trim());
    const instructions = data.instructions
      .split(".")
      .map((step) => step.trim())
      .filter(Boolean);

    const preparationTimeMinutes = parseInt(data.prepTime, 10) || 0;

    const categories = [];
    form.querySelectorAll('input[name="categories"]:checked').forEach((input) => {
      categories.push(input.value);
    });

    const newRecipe = {
      title: data.title,
      image: data.image || "https://via.placeholder.com/150",
      ingredients,
      instructions,
      cuisineType: data.cuisineType,
      preparationTimeMinutes,
      categories,
      likeCount: 0,
      email: user?.email || "anonymous@example.com",
    };

    try {
      const res = await fetch("https://recipe-book-server-navy.vercel.app/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRecipe),
      });

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Recipe Added!",
          text: "Your recipe has been successfully added!",
          confirmButtonColor: "#3085d6",
        });
        form.reset();
        navigate("/all-recipes");
      } else {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to add recipe.");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-8 font-inter">
      <title>Recipe Book || Add Recipe</title>
      <div className="card w-full max-w-xl shadow-2xl bg-white p-8 rounded-3xl">
        <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-600">
          Add A New Recipe
        </h2>
        <form onSubmit={handleSubmitRecipe} className="space-y-6 text-gray-800">
          <input
            name="title"
            type="text"
            required
            placeholder="Recipe Title"
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <input
            name="image"
            type="text"
            required
            placeholder="Image URL"
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <textarea
            name="ingredients"
            required
            placeholder="Ingredients (comma separated)"
            className="textarea textarea-bordered w-full bg-gray-100 rounded-2xl py-3 px-5 border border-gray-300 h-24 resize-y"
          />
          <textarea
            name="instructions"
            required
            placeholder="Instructions (dot separated)"
            className="textarea textarea-bordered w-full bg-gray-100 rounded-2xl py-3 px-5 border border-gray-300 h-32 resize-y"
          />
          <select
            name="cuisineType"
            required
            defaultValue=""
            className="select select-bordered w-full bg-gray-100 rounded-lg py-2 px-5 border border-gray-300"
          >
            <option value="" disabled hidden>
              Select Cuisine Type
            </option>
            <option>Italian</option>
            <option>Mexican</option>
            <option>Indian</option>
            <option>Chinese</option>
            <option>Others</option>
          </select>

          <input
            name="prepTime"
            type="number"
            required
            placeholder="Preparation Time (minutes)"
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />

          <div>
            <label className="block text-lg font-medium mb-3">Categories:</label>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map((cat) => (
                <label key={cat} className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="categories"
                    value={cat}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 bg-gradient-to-r from-purple-700 to-blue-600 text-white font-bold rounded-full shadow-lg hover:from-purple-800 hover:to-blue-700 transition-all"
          >
            Add Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
