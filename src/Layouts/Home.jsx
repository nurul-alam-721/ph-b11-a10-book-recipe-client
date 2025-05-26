import React from 'react';
import AllRecipes from '../Components/AllRecipes';
import Banner from '../Components/Banner';
import TopRecipes from '../Components/TopRecipes';

const Home = () => {
    return (
        <div>
           <Banner></Banner>
           <TopRecipes></TopRecipes>
        </div>
    );
};

export default Home;