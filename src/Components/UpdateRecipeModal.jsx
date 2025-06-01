
import React, { useState } from "react";
import Swal from "sweetalert2";

const UpdateRecipeModal = ({ recipe, onClose, onUpdated }) => {
  const [formData, setFormData] = useState({
    title: recipe.title,
    image: recipe.image,
    cuisineType: recipe.cuisineType,
    categories: recipe.categories.join(", "),
    preparationTimeMinutes: recipe.preparationTimeMinutes,
    ingredients: recipe.ingredients.join("\n"),
    instructions: recipe.instructions.join("\n"),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedRecipe = {
      ...formData,
      categories: formData.categories.split(",").map((c) => c.trim()),
      ingredients: formData.ingredients.split("\n").map((i) => i.trim()),
      instructions: formData.instructions.split("\n").map((s) => s.trim()),
    };

    try {
      const res = await fetch(`https://recipe-book-server-navy.vercel.app/recipes/${recipe._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedRecipe),
      });

      if (!res.ok) throw new Error("Update failed");

      Swal.fire("Updated!", "Recipe updated successfully.", "success");
      onUpdated(); 
    } catch (error) {
      Swal.fire("Error", "Failed to update recipe.", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-2xl w-full max-w-2xl shadow-xl overflow-y-auto max-h-[90vh]">
        <h2 className="text-2xl font-bold mb-4">Update Recipe</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="title" value={formData.title} onChange={handleChange} className="w-full input input-bordered" placeholder="Title" />
          <input name="image" value={formData.image} onChange={handleChange} className="w-full input input-bordered" placeholder="Image URL" />
          <input name="cuisineType" value={formData.cuisineType} onChange={handleChange} className="w-full input input-bordered" placeholder="Cuisine Type" />
          <input name="categories" value={formData.categories} onChange={handleChange} className="w-full input input-bordered" placeholder="Categories (comma separated)" />
          <input name="preparationTimeMinutes" value={formData.preparationTimeMinutes} onChange={handleChange} type="number" className="w-full input input-bordered" placeholder="Preparation Time (min)" />
          <textarea name="ingredients" value={formData.ingredients} onChange={handleChange} className="w-full textarea textarea-bordered" rows="4" placeholder="Ingredients (one per line)" />
          <textarea name="instructions" value={formData.instructions} onChange={handleChange} className="w-full textarea textarea-bordered" rows="4" placeholder="Instructions (one per line)" />

          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="btn btn-outline">Cancel</button>
            <button type="submit" className="btn btn-primary">Update</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateRecipeModal;
