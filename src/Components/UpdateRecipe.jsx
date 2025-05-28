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
    <div className="max-w-3xl mx-auto p-8 bg-white shadow-2xl rounded-2xl mt-8">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
        Update Recipe
      </h2>
      <form onSubmit={handleUpdate} className="flex flex-col gap-6">
        <input
          name="title"
          defaultValue={recipe.title}
          required
          placeholder="Title"
          className="input input-bordered w-full"
        />
        <input
          name="image"
          defaultValue={recipe.image}
          required
          placeholder="Image URL"
          className="input input-bordered w-full"
        />
        <textarea
          name="ingredients"
          defaultValue={recipe.ingredients.join(", ")}
          required
          placeholder="Ingredients (comma-separated)"
          className="textarea textarea-bordered w-full"
        />
        <textarea
          name="instructions"
          defaultValue={recipe.instructions.join(". ")}
          required
          placeholder="Instructions (period-separated)"
          className="textarea textarea-bordered w-full"
        />
        <select
          name="cuisineType"
          required
          className="select select-bordered w-full"
          defaultValue={recipe.cuisineType}
        >
          <option disabled>Select cuisine type</option>
          <option>Italian</option>
          <option>Mexican</option>
          <option>Indian</option>
          <option>Chinese</option>
          <option>Others</option>
        </select>
        <input
          name="prepTime"
          type="number"
          defaultValue={recipe.preparationTimeMinutes}
          required
          placeholder="Preparation Time (minutes)"
          className="input input-bordered w-full"
        />
        <div className="flex flex-wrap gap-4">
          {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map((cat) => (
            <label key={cat} className="label cursor-pointer space-x-2">
              <input
                type="checkbox"
                name="categories"
                value={cat}
                defaultChecked={recipe.categories.includes(cat)}
                className="checkbox checkbox-primary"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
        <button
          type="submit"
          className="btn bg-blue-500 text-white btn-block rounded-full text-lg"
        >
          Update Recipe
        </button>
      </form>
    </div>
  );
};

export default UpdateRecipe;
