import React, { use, useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { FaClock, FaUtensils } from "react-icons/fa";
import { BiEdit } from "react-icons/bi";
import { MdDeleteForever } from "react-icons/md";
import { Fade } from "react-awesome-reveal";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthProvider";

const MyRecipesDetails = () => {
  const recipe = useLoaderData();
  const { user } = use(AuthContext);
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const {
    _id,
    image,
    title,
    cuisineType,
    categories,
    preparationTimeMinutes,
    ingredients,
    instructions,
  } = recipe;

  const handleDeleteRecipe = (id) => {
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
        fetch(`https://recipe-book-server-navy.vercel.app/recipes/${id}/${user.email}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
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

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedRecipe = {
      title: form.title.value,
      image: form.image.value,
      ingredients: form.ingredients.value.split(",").map((ingredient) => ingredient.trim()),
      instructions: form.instructions.value.split(".").map((instruction) => instruction.trim()).filter(Boolean),
      cuisineType: form.cuisineType.value,
      preparationTimeMinutes: parseInt(form.prepTime.value),
      categories: Array.from(form.querySelectorAll('input[name="categories"]:checked')).map(
        (check) => check.value
      ),
    };

    fetch(`https://recipe-book-server-navy.vercel.app/recipes/${_id}/${user.email}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedRecipe),
    })
      .then((res) => res.json())
      .then(() => {
        Swal.fire("Updated!", "Recipe updated successfully", "success");
        setShowModal(false);
        navigate("/my-recipes");
      })
      .catch(() => alert("Failed to Update Recipe"));
  };

  return (
    <section className="min-h-screen py-10 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <title>Recipe Book || My Recipe Details</title>
      <Fade triggerOnce>
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-blue-200">
          <div className="relative">
            <img src={image} alt={title} className="w-full h-96 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-8 right-8">
              <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">{title}</h1>
              <div className="flex flex-wrap gap-4 text-white/90">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <FaUtensils />
                  <span>{cuisineType}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <FaClock />
                  <span>{preparationTimeMinutes} min</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-6">
            <div className="flex flex-wrap gap-2">
              {categories?.map((cat, idx) => (
                <span key={idx} className="px-4 py-2 bg-blue-500 text-white rounded-full shadow">
                  {cat}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowModal(true)}
                className="bg-green-500 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600"
              >
                <BiEdit />
                Update Recipe
              </button>
              <button
                onClick={() => handleDeleteRecipe(_id)}
                className="bg-red-500 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-red-600"
              >
                <MdDeleteForever />
                Delete
              </button>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-700 mb-2">Ingredients</h2>
              <ul className="list-disc list-inside text-gray-600">
                {ingredients?.map((item, idx) => <li key={idx}>{item}</li>)}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-700 mb-2">Instructions</h2>
              <ol className="list-decimal list-inside text-gray-600 space-y-1">
                {instructions?.map((step, idx) => <li key={idx}>{step}</li>)}
              </ol>
            </div>
          </div>
        </div>
      </Fade>

     
      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="card w-full max-w-xl max-h-[95vh] overflow-y-auto shadow-2xl bg-white p-8 rounded-3xl relative">
            <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-500">
              Update Recipe
            </h2>
            <form onSubmit={handleUpdate} className="space-y-6 text-gray-800 font-inter">
              <input
                name="title"
                type="text"
                defaultValue={title}
                required
                placeholder="Recipe Title"
                className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
              />
              <input
                name="image"
                type="text"
                defaultValue={image}
                required
                placeholder="Image URL"
                className="input input-bordered w-full bg-gray-100 rounded-full py-3 px-5 border border-gray-300"
              />
              <textarea
                name="ingredients"
                defaultValue={ingredients.join(", ")}
                required
                placeholder="Ingredients (comma separated)"
                className="textarea textarea-bordered w-full bg-gray-100 rounded-2xl py-3 px-5 border border-gray-300 h-24 resize-y"
              />
              <textarea
                name="instructions"
                defaultValue={instructions.join(". ")}
                required
                placeholder="Instructions (dot separated)"
                className="textarea textarea-bordered w-full bg-gray-100 rounded-2xl py-3 px-5 border border-gray-300 h-32 resize-y"
              />
              <select
                name="cuisineType"
                defaultValue={cuisineType}
                required
                className="select select-bordered w-full bg-gray-100 rounded-lg py-2 px-5 border border-gray-300"
              >
                <option disabled hidden>Select Cuisine Type</option>
                <option>Italian</option>
                <option>Mexican</option>
                <option>Indian</option>
                <option>Chinese</option>
                <option>Others</option>
              </select>
              <input
                name="prepTime"
                type="number"
                defaultValue={preparationTimeMinutes}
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
                        defaultChecked={categories.includes(cat)}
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
      )}
    </section>
  );
};

export default MyRecipesDetails;
