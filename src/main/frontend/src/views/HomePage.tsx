import React from 'react';


import NavbarComponent from "../components/NavbarComponent";
import ShiftPlanComponent from "../components/ShiftPlanComponent";
import {FooterComponent} from "../components/FooterComponent";



const Homepage: React.FC = () => {


    return (
        <div  >

            <NavbarComponent />
            <ShiftPlanComponent />
            <FooterComponent />



        </div>
    );
};

export default Homepage;
