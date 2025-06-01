import React, { useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Fade } from "react-awesome-reveal";
import { Link } from "react-router-dom";
import MyRecipe from "./MyRecipe";

const MyRecipes = () => {
  const [myRecipes, setMyRecipes] = useState([]);
  const { user } = React.useContext(AuthContext);

  useEffect(() => {
    if (user?.email) {
      fetch(`https://recipe-book-server-navy.vercel.app/recipes/user/${user.email}`)
        .then((res) => res.json())
        .then((data) => setMyRecipes(data));
    }
  }, [user]);

  return (
    <div>
      <title>Recipe Book || My Recipes</title>
      <Fade triggerOnce direction="up">
        <h2 className="text-3xl text-center font-bold text-blue-600 mb-2">
          My Recipes
        </h2>
      </Fade>

      <Fade triggerOnce direction="up" delay={150}>
        <p className="text-center text-blue-400 font-semibold text-lg mb-6">
          Total Recipes: {myRecipes.length}
        </p>
      </Fade>

      {myRecipes.length === 0 && (
        <Fade triggerOnce direction="up" delay={300}>
          <div className="max-w-xl mx-auto p-8 rounded-3xl border-blue-300 bg-gradient-to-r from-blue-50 to-purple-50 shadow-xl">
            <p className="text-center text-blue-700 font-semibold text-xl">
              You have no recipes yet.
            </p>
            <p className="text-center mt-2 text-blue-500 mb-6">
              Start adding your favorite recipes to see them here!
            </p>
            <div className="text-center">
              <Link
                to="/add-recipe"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-full font-semibold shadow-md hover:bg-blue-700 transition"
              >
                Go to Add Recipe
              </Link>
            </div>
          </div>
        </Fade>
      )}

      {myRecipes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 rounded-xl shadow-xl">
          <Fade triggerOnce direction="up" cascade damping={0.1}>
            {myRecipes.map((recipe) => (
              <MyRecipe key={recipe._id} recipe={recipe} />
            ))}
          </Fade>
        </div>
      )}
    </div>
  );
};

export default MyRecipes;
