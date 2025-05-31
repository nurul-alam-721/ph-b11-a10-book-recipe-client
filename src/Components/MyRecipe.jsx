import React from 'react';
import { Link } from 'react-router';

const MyRecipe = ({recipe}) => {
  const { _id, image, title, cuisineType, likeCount, preparationTimeMinutes } = recipe;
  return (
    <div key={_id} className="bg-white shadow-lg rounded-xl overflow-hidden">
      <title>Recipe Book || My Recipe</title>
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-bold mb-1">{title}</h2>
        <p className="text-sm text-gray-600">Cuisine: {cuisineType}</p>
        <p className="text-sm text-gray-600">Likes: {likeCount}</p>
        <p className="text-sm text-gray-600 mb-3">Prep Time: {preparationTimeMinutes} mins</p>
        <Link to={`/my-recipes/${_id}`}>
          <button className="bg-blue-500 rounded-full text-white px-4 py-2 hover:bg-blue-600">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}
export default MyRecipe;