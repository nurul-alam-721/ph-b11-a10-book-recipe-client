import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";
import { Fade } from "react-awesome-reveal";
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
      <title>Recipe Book || My Recipes</title>
      <Fade triggerOnce direction="up">
        <h2 className="text-3xl text-center font-bold text-blue-500">
          My Recipes
        </h2>
      </Fade>
      
      <Fade triggerOnce direction="up" delay={200}>
        <p className="text-blue-400 font-semibold text-lg mx-4">
          My Total Recipes: {myRecipes.length}
        </p>
      </Fade>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 p-4 rounded-xl shadow-xl">
        <Fade triggerOnce direction="up" cascade damping={0.1}>
          {myRecipes.map(recipe => (
            <MyRecipe key={recipe._id} recipe={recipe}></MyRecipe>
          ))}
        </Fade>
      </div>
    </div>
  );
};

export default MyRecipes;