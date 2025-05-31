import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const UpdateRecipe = () => {
  const recipe = useLoaderData();
  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const updatedRecipe = {
      title: data.title,
      image: data.image,
      ingredients: data.ingredients.split(",").map((i) => i.trim()),
      instructions: data.instructions
        .split(".")
        .map((i) => i.trim())
        .filter(Boolean),
      cuisineType: data.cuisineType,
      preparationTimeMinutes: parseInt(data.prepTime, 10),
      categories: Array.from(
        form.querySelectorAll('input[name="categories"]:checked')
      ).map((i) => i.value),
    };

    fetch(`http://localhost:5000/recipes/${recipe._id}/${recipe.email}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedRecipe),
    })
      .then((res) => res.json())
      .then(() => {
        Swal.fire("Updated!", "Recipe updated successfully", "success");
        navigate("/my-recipes");
      })
      .catch(() => Swal.fire("Error", "Failed to update recipe", "error"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-8 bg-blue-50 font-inter">
      <title>Recipe Book || Update Recipe</title>
      <div className="card w-full max-w-2xl shadow-2xl bg-white p-8 rounded-3xl">
        <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-600">
          Update Recipe
        </h2>
        <form onSubmit={handleUpdate} className="space-y-6 text-gray-800">
          <input
            name="title"
            type="text"
            required
            placeholder="Recipe Title"
            defaultValue={recipe.title}
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <input
            name="image"
            type="text"
            required
            placeholder="Image URL"
            defaultValue={recipe.image}
            className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
          />
          <textarea
            name="ingredients"
            required
            placeholder="Ingredients (comma separated)"
            defaultValue={recipe.ingredients.join(", ")}
            className="textarea textarea-bordered w-full bg-gray-100 rounded-2xl py-3 px-5 border border-gray-300 h-24 resize-y"
          />
          <textarea
            name="instructions"
            required
            placeholder="Instructions (dot separated)"
            defaultValue={recipe.instructions.join(". ")}
            className="textarea textarea-bordered w-full bg-gray-100 rounded-2xl py-3 px-5 border border-gray-300 h-32 resize-y"
          />
          <select
            name="cuisineType"
            required
            defaultValue={recipe.cuisineType}
            className="select select-bordered w-full bg-gray-100 rounded-lg py-2 px-5 border border-gray-300"
          >
            <option value="" disabled>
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
            defaultValue={recipe.preparationTimeMinutes}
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
                    defaultChecked={recipe.categories.includes(cat)}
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
            Update Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateRecipe;
