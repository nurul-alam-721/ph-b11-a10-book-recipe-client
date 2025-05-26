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

    fetch("http://localhost:5000/recipes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(newRecipe),
    })
      .then((res) => res.json())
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
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto p-8 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-200 dark:border-gray-700">
        <h2 className="text-3xl font-bold mb-8 text-center text-white">
          Add A New Recipe
        </h2>
        <form
          onSubmit={handleSubmitRecipe}
          className="flex flex-col gap-6 w-full"
        >
          <div className="space-y-1">
            <label className="text-gray-700 dark:text-gray-300 font-medium">Title</label>
            <input
              name="title"
              type="text"
              required
              placeholder="Recipe title"
              className="input input-bordered w-full bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-700 dark:text-gray-300 font-medium">Image URL</label>
            <input
              name="image"
              type="text"
              required
              placeholder="https://example.com/image.jpg"
              className="input input-bordered w-full bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-700 dark:text-gray-300 font-medium">Ingredients</label>
            <textarea
              name="ingredients"
              required
              placeholder="Enter ingredients, separated by commas"
              className="textarea textarea-bordered w-full bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
              rows={3}
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-700 dark:text-gray-300 font-medium">Instructions</label>
            <textarea
              name="instructions"
              required
              placeholder="Enter instructions, separated by periods"
              className="textarea textarea-bordered w-full bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
              rows={5}
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-700 dark:text-gray-300 font-medium">Cuisine Type</label>
            <select
              name="cuisineType"
              required
              className="select select-bordered w-full bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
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
          </div>

          <div className="space-y-1">
            <label className="text-gray-700 dark:text-gray-300 font-medium">Preparation Time (minutes)</label>
            <input
              name="prepTime"
              type="number"
              required
              placeholder="30"
              className="input input-bordered w-full bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
            />
          </div>

          <div className="space-y-2">
            <label className="text-gray-700 dark:text-gray-300 font-medium">Categories</label>
            <div className="flex flex-wrap gap-4">
              {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map((cat) => (
                <label key={cat} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="categories"
                    value={cat}
                    className="checkbox checkbox-primary dark:checkbox-accent"
                  />
                  <span className="text-gray-700 dark:text-gray-300">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 btn  text-white border-0 bg-blue-500 w-full py-3 text-lg font-medium rounded-full"
          >
            Add Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;