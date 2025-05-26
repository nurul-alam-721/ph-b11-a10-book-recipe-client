import React from 'react';

const AddRecipe = () => {
  const handleSubmitRecipe = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newRecipe = Object.fromEntries(formData.entries());
    console.log(newRecipe);

    fetch('http://localhost:5000/recipes', {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(newRecipe)
    })
    .then(res=>res.json())
    .then(data=>{
        console.log('Data after post:', data);
    })
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-blue-200 shadow-2xl rounded-2xl mt-8">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Add A New Recipe</h2>

      <form onSubmit={handleSubmitRecipe} className="flex flex-col gap-6 w-full">
       
        <div className="form-control w-full">
          <label className="label font-semibold">Image URL</label>
          <input
            type="text"
            name="image"
            placeholder="Enter image URL"
            className="input input-bordered bg-white rounded-2xl w-full"
            required
          />
        </div>

       
        <div className="form-control w-full">
          <label className="label font-semibold">Title</label>
          <input
            type="text"
            name="title"
            placeholder="Recipe Title"
            className="input input-bordered bg-white rounded-2xl w-full"
            required
          />
        </div>

      
        <div className="form-control w-full">
          <label className="label font-semibold">Ingredients</label>
          <textarea
            name="ingredients"
            placeholder="List ingredients"
            className="textarea textarea-bordered bg-white rounded-2xl w-full"
            required
          />
        </div>

       
        <div className="form-control w-full">
          <label className="label font-semibold">Instructions</label>
          <textarea
            name="instructions"
            placeholder="Step-by-step instructions"
            className="textarea textarea-bordered bg-white rounded-2xl w-full"
            required
          />
        </div>

      
        <div className="form-control w-full">
          <label className="label font-semibold">Cuisine Type</label>
          <select
            name="cuisineType"
            className="select select-bordered bg-white rounded-2xl w-full"
            required
          >
            <option disabled selected value="">
              Select cuisine type
            </option>
            <option>Italian</option>
            <option>Mexican</option>
            <option>Indian</option>
            <option>Chinese</option>
            <option>Others</option>
          </select>
        </div>

       
        <div className="form-control w-full">
          <label className="label font-semibold">Preparation Time (minutes)</label>
          <input
            type="number"
            name="prepTime"
            placeholder="Time Needed For Preperation"
            className="input input-bordered bg-white rounded-2xl w-full"
            required
          />
        </div>

        {/* Categories */}
        <div className="form-control w-full">
          <label className="label font-semibold mb-2">Categories</label>
          <div className="flex flex-wrap gap-4">
            {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map((cat) => (
              <label key={cat} className="label cursor-pointer space-x-2">
                <input
                  type="checkbox"
                  name="categories"
                  value={cat}
                  className="checkbox checkbox-sm checkbox-primary"
                />
                <span className="label-text">{cat}</span>
              </label>
            ))}
          </div>
        </div>

       
        <button type="submit" className="btn bg-blue-500 border-0 btn-block rounded-full text-lg">
          Add Recipe
        </button>
      </form>
    </div>
  );
};

export default AddRecipe;
