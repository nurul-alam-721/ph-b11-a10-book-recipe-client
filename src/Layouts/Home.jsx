import React from 'react';
import AllRecipes from '../Components/AllRecipes';
import Banner from '../Components/Banner';
import TopRecipes from '../Components/TopRecipes';
import TipsHacks from '../Components/TipsHacks';
import ChefLevels from '../Components/ChefLevels';
import { useLoaderData } from 'react-router';

const Home = () => {
    const topRecipes = useLoaderData();
    return (
        <div>
           <Banner></Banner>
           <TopRecipes topRecipes={topRecipes}></TopRecipes>
           <ChefLevels></ChefLevels>
           <TipsHacks></TipsHacks>
        </div>
    );
};

export default Home;