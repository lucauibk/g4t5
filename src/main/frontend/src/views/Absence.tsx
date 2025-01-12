import '../styles/Absence.css';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import React from "react";
import NavbarComponent from "../components/NavbarComponent";
import {FooterComponent} from "../components/FooterComponent";
import AbsenceComponent from "../components/AbsenceComponent";

class Absence extends React.Component {

    render() {
        return (
            <div>
                <NavbarComponent />
                <AbsenceComponent/>
                <FooterComponent />
            </div>
        );
    }
}

export default Absence;
