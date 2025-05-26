import React from 'react';
import { Link } from 'react-router';

const MyRecipe = ({ myRecipe}) => {
    const {_id, image, title, cuisineType, likeCount, preparationTimeMinutes } = myRecipe;
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-bold mb-1">{title}</h2>
        <p className="text-sm text-gray-600">Cuisine: {cuisineType}</p>
        <p className="text-sm text-gray-600">Likes: {likeCount}</p>
        <p className="text-sm text-gray-600 mb-3">Prep Time: {preparationTimeMinutes} mins</p>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600">
          <Link to={`/my-recipes/${_id}`}>View Details</Link>
        </button>
      </div>
    </div>
  );
};

export default MyRecipe;
