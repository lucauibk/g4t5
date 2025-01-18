import React, { useState, useEffect } from "react";
import NavbarComponent from "../components/NavbarComponent";
import ShiftPlan from "../components/ShiftPlan";
import PreviousShiftplans from "../components/PreviousShiftplans";


const CreateShiftplan: React.FC =() =>{
    const exampleShifts = [
        { day: 0, shift: 0, filledHours: 4 },
        { day: 0, shift: 1, filledHours: 2 },
        { day: 1, shift: 0, filledHours: 3 },
        { day: 2, shift: 3, filledHours: 4 },
    ];

    return (
        <div>
            <div><NavbarComponent/></div>
        <div className="min-h-screen flex items-center justify-center">
            <PreviousShiftplans shifts={exampleShifts} />
        </div>
        </div>
    );
};

export default CreateShiftplan