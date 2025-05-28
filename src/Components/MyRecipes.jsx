import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";
import MyRecipe from "./MyRecipe";

const MyRecipes = () => {
  const [myRecipes, setMyRecipes] = useState([]);
  const { user } = use(AuthContext);
  console.log(myRecipes);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:5000/recipes/user/${user.email}`)
        .then((res) => res.json())
        .then((data) => setMyRecipes(data));
    }
  }, [user]);
  return (
    <div>
      <h2 className="text-3xl text-center font-bold text-blue-500">
        My Recipes
      </h2>
      <p className="text-blue-400 font-semibold text-lg mx-4">
        My Total Recipes: {myRecipes.length}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 p-4 rounded-xl shadow-xl">
        {myRecipes.map(recipe =><MyRecipe key={recipe._id} recipe={recipe}></MyRecipe> )}
      </div>
    </div>
  );
};

export default MyRecipes;
