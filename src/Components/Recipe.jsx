import React from 'react';
import { Link } from 'react-router';
import { Fade } from "react-awesome-reveal";

const Recipe = ({ recipe }) => {
  const {_id, image, title, cuisineType, likeCount, preparationTimeMinutes } = recipe;
  
  return (
    <Fade triggerOnce direction="up">
      <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition duration-300 transform hover:scale-105">
        <img src={image} alt={recipe.title} className="w-full h-48 object-cover" />
        <div className="p-4">
          <h2 className="text-lg font-bold mb-1">{title}</h2>
          <p className="text-sm text-gray-600">Cuisine: {cuisineType}</p>
          <p className="text-sm text-gray-600">Likes: {likeCount}</p>
          <p className="text-sm text-gray-600 mb-3">Prep Time: {preparationTimeMinutes} mins</p>
          <button className="bg-blue-500 rounded-full text-white px-4 py-2 hover:bg-blue-600 transition duration-300">
            <Link to={`/recipes/${_id}`}>View Details</Link>
          </button>
        </div>
      </div>
    </Fade>
  );
};

export default Recipe;