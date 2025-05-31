import React from "react";
import { Link } from "react-router-dom";
import Recipe from "./Recipe";

const TopRecipes = ({ topRecipes }) => {
  return (
    <section className="px-4">
      <h2 className="text-3xl text-center font-bold text-blue-500 mb-8 mt-12">
        Top 6 Recipes
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {topRecipes.map((recipe) => (
          <Recipe key={recipe._id} recipe={recipe} />
        ))}
      </div>

      <div className="text-center mb-12">
        <Link to="/all-recipes">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-full transition-all">
            Show All Recipes
          </button>
        </Link>
      </div>
    </section>
  );
};

export default TopRecipes;
