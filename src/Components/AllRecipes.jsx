import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";
import { Fade } from "react-awesome-reveal";
import Recipe from "./Recipe";

const AllRecipes = () => {
  const recipes = useLoaderData();

 let uniqueCuisines = Array.from(
  new Set(recipes.map((cuisine) => cuisine.cuisineType).filter(Boolean))
);

const cuisineTypes = ["All"];
const filteredCuisines = uniqueCuisines.filter((c) => c !== "Others");
cuisineTypes.push(...filteredCuisines);
cuisineTypes.push("Others");


  const [selectedCuisine, setSelectedCuisine] = useState("All");

  const filteredRecipes =
    selectedCuisine === "All"
      ? recipes
      : selectedCuisine === "Others"
      ? recipes.filter((r) => !r.cuisineType || r.cuisineType === "Others")
      : recipes.filter((r) => r.cuisineType === selectedCuisine);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <title>Recipe Book || All Recipes</title>

      <Fade triggerOnce direction="up">
        <h2 className="text-4xl text-center font-extrabold text-blue-500 mt-8">
          All Recipes
        </h2>
      </Fade>

      <div className="my-6 flex justify-center">
        <select
          className="
            border border-blue-400 
            rounded-md 
            px-5 py-2 
            text-blue-500
            font-semibold
            shadow-md
            transition
            duration-200
            ease-in-out
            cursor-pointer
            hover:bg-blue-50
          "
          value={selectedCuisine}
          onChange={(e) => setSelectedCuisine(e.target.value)}
        >
          {cuisineTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <Fade triggerOnce direction="up" delay={200}>
        <p className="text-center text-blue-500 font-semibold text-lg mb-4">
          Total Recipes: {filteredRecipes.length}
        </p>
      </Fade>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 rounded-xl shadow-lg bg-white">
        <Fade triggerOnce direction="up" cascade damping={0.1}>
          {filteredRecipes.map((recipe) => (
            <Recipe key={recipe.id} recipe={recipe} />
          ))}
        </Fade>
      </div>
    </div>
  );
};

export default AllRecipes;
