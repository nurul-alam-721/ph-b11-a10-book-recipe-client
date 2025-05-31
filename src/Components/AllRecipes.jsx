import React from "react";
import { useLoaderData } from "react-router-dom";
import { Fade } from "react-awesome-reveal";
import Recipe from "./Recipe";

const AllRecipes = () => {
  const recipes = useLoaderData();
  console.log("Recipes after load:", recipes);
  
  return (
    <div>
       <title>Recipe Book || All Recipes</title>
      <Fade triggerOnce direction="up">
        <h2 className="text-3xl text-center font-bold text-blue-500">
          All Recipes
        </h2>
      </Fade>
      
      <Fade triggerOnce direction="up" delay={200}>
        <p className="text-blue-900 font-semibold text-lg mx-4">
          Total Recipes: {recipes.length}
        </p>
      </Fade>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 p-4 rounded-xl shadow-xl">
        <Fade triggerOnce direction="up" cascade damping={0.1}>
          {recipes.map((recipe) => (
            <Recipe key={recipe._id} recipe={recipe}></Recipe>
          ))}
        </Fade>
      </div>
    </div>
  );
};

export default AllRecipes;