import React from 'react';

const Recipe = ({ recipe }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden">
      <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-bold mb-1">{recipe.title}</h2>
        <p className="text-sm text-gray-600">Cuisine: {recipe.cuisineType}</p>
        <p className="text-sm text-gray-600">Likes: {recipe.likeCount}</p>
        <p className="text-sm text-gray-600 mb-3">Prep Time: {recipe.preparationTimeMinutes} mins</p>
        <button className="bg-blue-500 rounded-full text-white px-4 py-2 rounded hover:bg-blue-600">
          View Details
        </button>
      </div>
    </div>
  );
};

export default Recipe;
