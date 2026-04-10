import React from 'react';
import Naveber from '../component/shaer/naverber/Naveber';
import { Outlet } from 'react-router';
import Books from '../pages/homepage/Books';

const MainLayeout = () => {
    return (
        <div>
            <Naveber></Naveber>
            <Outlet>
                
            </Outlet>
        </div>
    );
};

export default MainLayeout;