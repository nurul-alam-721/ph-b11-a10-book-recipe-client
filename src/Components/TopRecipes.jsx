import React from "react";
import { Fade } from "react-awesome-reveal";
import Recipe from "./Recipe";


const TopRecipes = ({topRecipes}) => {
  return (
    <section>
      <h2 className="text-3xl text-center font-bold text-blue-500 mb-4 my-8">
        Top 6 Recipes
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 rounded-xl shadow-xl">
        {topRecipes.map((recipe) => (
          <Recipe key={recipe._id} recipe={recipe} />
        ))}
      </div>
    </section>
  );
};


export default TopRecipes;
