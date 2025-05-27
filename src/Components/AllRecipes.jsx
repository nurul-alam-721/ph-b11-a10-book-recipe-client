import React from "react";
import { useLoaderData } from "react-router-dom";
import Recipe from "./Recipe";

const AllRecipes = () => {
  const recipes = useLoaderData();
  console.log("Recipes after load:", recipes);
  return (
    <div>
      <h2 className="text-3xl text-center font-bold text-blue-500">
        All Recipes
      </h2>
      <p className="text-blue-900 font-semibold text-lg mx-4">
        Total Recipes: {recipes.length}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 p-4 rounded-xl shadow-xl">
        {recipes.map((recipe) => (
          <Recipe key={recipe._id} recipe={recipe}></Recipe>
        ))}
      </div>
    </div>
  );
};

export default AllRecipes;
