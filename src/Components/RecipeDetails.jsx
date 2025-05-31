import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";
import { FaThumbsUp, FaClock, FaUtensils } from "react-icons/fa";
import { Fade, Slide } from "react-awesome-reveal";

const RecipeDetails = () => {
  const recipe = useLoaderData();
  const {
    _id,
    image,
    title,
    cuisineType,
    categories,
    preparationTimeMinutes,
    likeCount,
    ingredients,
    instructions,
  } = recipe;

  const [countLike, setCountLike] = useState(likeCount || 0);

  const handleLikeCount = async () => {
    const updatedLikeCount = countLike + 1;
    setCountLike(updatedLikeCount);

    try {
      await fetch(`http://localhost:5000/recipes/${_id}/likeCount`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ likeCount: updatedLikeCount }),
      });
    } catch (err) {
      console.error("Error updating like count:", err);
    }
  };

  return (
    <section className="min-h-screen py-10 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Fade triggerOnce direction="up" duration={800}>
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-blue-200">
          <div className="relative">
            <img
              src={image}
              alt={title}
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            <Slide triggerOnce direction="up" delay={300}>
              <div className="absolute bottom-6 left-8 right-8">
                <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">{title}</h1>
                <div className="flex flex-wrap gap-4 text-white/90">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    <FaUtensils className="w-4 h-4" />
                    <span className="text-sm font-medium">{cuisineType}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    <FaClock className="w-4 h-4" />
                    <span className="text-sm font-medium">{preparationTimeMinutes} min</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    <FaThumbsUp className="w-4 h-4" />
                    <span className="text-sm font-medium">{countLike} likes</span>
                  </div>
                </div>
              </div>
            </Slide>
          </div>

          <div className="p-8 space-y-8">
            <Fade triggerOnce direction="up" delay={400}>
              <div className="flex flex-wrap gap-2">
                {categories?.map((category, idx) => (
                  <span 
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </Fade>

            <Fade triggerOnce direction="up" delay={500}>
              <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200/50">
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                    {countLike} people interested in this recipe
                  </h3>
                  <p className="text-gray-600 font-medium">Join them by showing your appreciation!</p>
                </div>
                
                <button
                  onClick={handleLikeCount}
                  className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
                >
                  <div className="flex items-center gap-3 relative z-10">
                    <FaThumbsUp className="w-6 h-6" />
                    <span className="text-lg">{countLike}</span>
                  </div>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
              </div>
            </Fade>

            <hr className="border-blue-200" />

            <div className="grid lg:grid-cols-2 gap-8">
              <Slide triggerOnce direction="left" delay={600}>
                <div className="group bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500 border border-blue-200/50">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                      <FaUtensils className="text-white text-xl" />
                    </div>
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      Ingredients
                    </h3>
                  </div>
                  
                  <div className="space-y-3 max-h-80 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-blue-100">
                    {ingredients?.map((item, idx) => (
                      <Fade key={idx} triggerOnce direction="up" delay={700 + idx * 50}>
                        <div className="flex items-center gap-3 p-3 bg-white/70 rounded-lg hover:bg-white/90 transition duration-300 border border-blue-200/30">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full flex-shrink-0"></div>
                          <span className="text-gray-700 font-medium">{item}</span>
                        </div>
                      </Fade>
                    ))}
                  </div>
                </div>
              </Slide>

              <Slide triggerOnce direction="right" delay={700}>
                <div className="group bg-gradient-to-br from-purple-50 to-pink-100 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500 border border-purple-200/50">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl">📝</span>
                    </div>
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      Instructions
                    </h3>
                  </div>
                  
                  <div className="space-y-4 max-h-80 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-purple-500 scrollbar-track-purple-100">
                    {instructions?.map((step, idx) => (
                      <Fade key={idx} triggerOnce direction="up" delay={800 + idx * 100}>
                        <div className="flex gap-4 p-4 bg-white/70 rounded-lg hover:bg-white/90 transition duration-300 border border-purple-200/30">
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                            {idx + 1}
                          </div>
                          <span className="text-gray-700 font-medium leading-relaxed">{step}</span>
                        </div>
                      </Fade>
                    ))}
                  </div>
                </div>
              </Slide>
            </div>
          </div>
        </div>
      </Fade>
    </section>
  );
};

export default RecipeDetails;