import React from 'react';
import MyRecipe from './MyRecipe';

const MyRecipes = () => {
    
    return (
         <div>
              <h2 className='text-3xl text-center font-bold text-blue-500'>My Recipes</h2>
               <p className='text-blue-400 font-semibold text-lg mx-4'>My Total Recipes: </p>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 p-4 rounded-xl shadow-xl'>
                {/* {
                myRecipes.map((myRecipe, index)=> <MyRecipe key={index} myRecipe={myRecipe}></MyRecipe>)
                } */}
              </div>
            </div>
    );
};

export default MyRecipes;