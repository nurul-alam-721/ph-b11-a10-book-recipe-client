import React from 'react';
import AllRecipes from '../Components/AllRecipes';
import Banner from '../Components/Banner';
import TopRecipes from '../Components/TopRecipes';
import TipsHacks from '../Components/TipsHacks';
import ChefLevels from '../Components/ChefLevels';

const Home = () => {
    return (
        <div>
           <Banner></Banner>
           <TopRecipes></TopRecipes>
           <ChefLevels></ChefLevels>
           <TipsHacks></TipsHacks>
        </div>
    );
};

export default Home;