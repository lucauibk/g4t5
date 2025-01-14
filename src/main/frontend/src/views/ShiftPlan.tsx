import '../styles/Absence.css';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import React from "react";
import NavbarComponent from "../components/NavbarComponent";
import {FooterComponent} from "../components/FooterComponent";
import AbsenceComponent from "../components/AbsenceComponent";
import ShiftPlanComponent from "../components/ShiftPlanComponent";

const ShiftPlan: React.FC = () => {

        return (
            <div>
                <NavbarComponent />
                <ShiftPlanComponent/>
                <FooterComponent />
            </div>
        );
}

export default ShiftPlan;
