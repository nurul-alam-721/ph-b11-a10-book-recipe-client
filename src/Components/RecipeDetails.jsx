import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { FaThumbsUp } from "react-icons/fa";
import { BiEdit } from "react-icons/bi";
import { MdDeleteForever } from "react-icons/md";
import Swal from "sweetalert2";

const RecipeDetails = () => {
  const recipe = useLoaderData();
  const navigate = useNavigate();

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

  const handleDeleteRecipe = (id) => {
    Swal.fire({
      title: "Are you sure you want to delete this recipe?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/recipes/${id}`, {
          method: "DELETE",
        })
          .then((res) => {
            if (!res.ok) {
              throw new Error("Failed to delete recipe");
            }
            return res.json();
          })
          .then((data) => {
            console.log('data after delete', data);
            Swal.fire({
                title: "Deleted!",
                text: "Recipe has been removed from everywhere.",
                icon: "success",
              }).then(() => {
                navigate("/my-recipes");
              });
          })
          .catch((err) => {
            console.error(err);
            Swal.fire({
              title: "Error!",
              text: "Something went wrong.",
              icon: "error",
            });
          });
      }
    });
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
              <h1 className="text-4xl font-bold text-blue-700">{title}</h1>
              <p className="text-sm text-gray-500 mt-1">
                <span className="font-medium text-blue-500">Cuisine:</span>{" "}
                {cuisineType} &nbsp;&bull;&nbsp;
                <span className="font-medium text-blue-500">Time:</span>{" "}
                {preparationTimeMinutes} min
              </p>
              <p className="text-sm text-gray-500">
                <span className="font-medium text-blue-500">Categories:</span>{" "}
                {categories?.join(", ")}
              </p>
            </div>

            <div className="flex items-center gap-2 text-blue-600 font-semibold bg-blue-100 px-3 py-1 rounded-full hover:bg-blue-200 transition">
              <FaThumbsUp className="w-5 h-5" />
              <span>{likeCount}</span>
            </div>
          </div>

          <div className="gap-4 flex">
            <button className="btn bg-green-500 border-0">
              <BiEdit size={20}></BiEdit> Edit
            </button>
            <button
              onClick={() => handleDeleteRecipe(_id)}
              className="btn btn-error text-white"
            >
              <MdDeleteForever size={20} /> Delete
            </button>
          </div>

          <hr className="border-blue-200" />

          <div className="w-full flex flex-col lg:flex-row gap-8">
            <div className="flex-1 bg-blue-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">
                Ingredients
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-800">
                {ingredients?.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex-1 bg-blue-50 p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">
                Instructions
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-800 max-h-80 overflow-y-auto pr-2">
                {instructions?.map((step, idx) => (
                  <li key={idx}>{step}</li>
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
