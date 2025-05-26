import React from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const AddRecipe = () => {
  const navigate = useNavigate();

  const handleSubmitRecipe = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const ingredients = data.ingredients.split(",").map((item) => item.trim());
    const instructions = data.instructions
      .split(".")
      .map((step) => step.trim())
      .filter(Boolean);
    const preparationTimeMinutes = parseInt(data.prepTime, 10);

    const categories = [];
    form
      .querySelectorAll('input[name="categories"]:checked')
      .forEach((input) => {
        categories.push(input.value);
      });

    const newRecipe = {
      title: data.title,
      image: data.image,
      ingredients,
      instructions,
      cuisineType: data.cuisineType,
      preparationTimeMinutes,
      categories,
      likeCount: 0,
    };

    // Save to both "recipes" and "my-recipes"
    const saveEndpoints = [
      "http://localhost:5000/recipes",
      "http://localhost:5000/my-recipes",
    ];

    Promise.all(
      saveEndpoints.map((url) =>
        fetch(url, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(newRecipe),
        })
      )
    )
      .then(() => {
        form.reset();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Your recipe has been added",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/all-recipes");
      })
      .catch(() => console.log("Failed to add recipe"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="card w-full max-w-2xl shadow-2xl bg-blue-100 p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-500">
          Add New Recipe
        </h2>
        <form onSubmit={handleSubmitRecipe} className="space-y-4 text-black">
          <input
            name="title"
            type="text"
            required
            placeholder="Recipe title"
            className="input input-bordered w-full bg-white rounded-2xl"
          />
          <input
            name="image"
            type="text"
            required
            placeholder="Image URL"
            className="input input-bordered w-full bg-white rounded-2xl"
          />
          <textarea
            name="ingredients"
            required
            placeholder="Ingredients (comma separated)"
            className="textarea textarea-bordered w-full bg-white rounded-2xl"
            rows={2}
          />
          <textarea
            name="instructions"
            required
            placeholder="Instructions (period separated)"
            className="textarea textarea-bordered w-full bg-white rounded-2xl"
            rows={3}
          />
          <select
            name="cuisineType"
            required
            className="select select-bordered w-full bg-white rounded-2xl"
          >
            <option disabled value="">
              Select cuisine type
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
            className="input input-bordered w-full bg-white rounded-2xl"
          />
          <div>
            <label className="block text-sm font-medium text-blue-700 mb-1">
              Categories
            </label>
            <div className="flex flex-wrap gap-2">
              {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map(
                (cat) => (
                  <label key={cat} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="categories"
                      value={cat}
                      className="checkbox checkbox-primary"
                    />
                    <span className="text-sm">{cat}</span>
                  </label>
                )
              )}
            </div>
          </div>
          <button
            type="submit"
            className="btn bg-blue-500 rounded-full w-full mt-2 text-white"
          >
            Submit Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
