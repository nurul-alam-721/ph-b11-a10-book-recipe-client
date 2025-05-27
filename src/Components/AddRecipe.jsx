import React, { use} from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const AddRecipe = () => {
  const navigate = useNavigate();
  const { user } = use(AuthContext);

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
      email: user?.email,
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
    <div className="max-w-3xl mx-auto p-8 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl mt-8">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-600 dark:text-blue-300">
        Add A New Recipe
      </h2>
      <form
        onSubmit={handleSubmitRecipe}
        className="flex flex-col gap-6 w-full"
      >
        <input
          name="title"
          type="text"
          required
          placeholder="Title"
          className="input input-bordered w-full bg-white dark:bg-gray-900 dark:text-white"
        />
        <input
          name="image"
          type="text"
          required
          placeholder="Image URL"
          className="input input-bordered w-full bg-white dark:bg-gray-900 dark:text-white"
        />
        <textarea
          name="ingredients"
          required
          placeholder="Ingredients (comma-separated)"
          className="textarea textarea-bordered w-full bg-white dark:bg-gray-900 dark:text-white"
        />
        <textarea
          name="instructions"
          required
          placeholder="Instructions (period-separated)"
          className="textarea textarea-bordered w-full bg-white dark:bg-gray-900 dark:text-white"
        />
        <select
          name="cuisineType"
          required
          className="select select-bordered w-full bg-white dark:bg-gray-900 dark:text-white"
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
          className="input input-bordered w-full bg-white dark:bg-gray-900 dark:text-white"
        />
        <div className="flex flex-wrap gap-4">
          {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map((cat) => (
            <label key={cat} className="label cursor-pointer space-x-2 dark:text-white">
              <input
                type="checkbox"
                name="categories"
                value={cat}
                className="checkbox checkbox-primary"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
        <button
          type="submit"
          className="btn bg-blue-500 border-0 btn-block rounded-full text-lg text-white hover:bg-blue-600"
        >
          Add Recipe
        </button>
      </form>
    </div>
  );
};

export default AddRecipe;
