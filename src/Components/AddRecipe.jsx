import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const AddRecipe = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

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
    <div className="min-h-screen flex items-center justify-center py-8 bg-blue-50">
      <div className="card w-full max-w-xl shadow-2xl bg-blue-100 p-6 rounded-3xl">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-500">
          Add A New Recipe
        </h2>
        <form onSubmit={handleSubmitRecipe} className="space-y-4 text-black">
          <input
            name="title"
            type="text"
            required
            placeholder="Title"
            className="input input-bordered w-full bg-white rounded-full"
          />
          <input
            name="image"
            type="text"
            required
            placeholder="Image URL"
            className="input input-bordered w-full bg-white rounded-full"
          />
          <textarea
            name="ingredients"
            required
            placeholder="Ingredients (comma-separated)"
            className="textarea textarea-bordered w-full bg-white rounded-2xl"
          />
          <textarea
            name="instructions"
            required
            placeholder="Instructions (period-separated)"
            className="textarea textarea-bordered w-full bg-white rounded-2xl"
          />
          <select
            name="cuisineType"
            required
            className="select select-bordered w-full bg-white rounded-full"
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
            className="input input-bordered w-full bg-white rounded-full"
          />
          <div className="flex flex-wrap gap-4">
            {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map((cat) => (
              <label
                key={cat}
                className="label cursor-pointer space-x-2 text-black"
              >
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
            className="btn bg-purple-900 text-white rounded-full w-full mt-2"
          >
            Add Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
