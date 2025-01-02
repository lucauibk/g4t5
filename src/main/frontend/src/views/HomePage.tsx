/**
 * This code is part of the skeleton project provided for students of the course "Software
 * Architecture" offered by Innsbruck University.
 */
import logo from '../logo.svg';
import '../styles/App.css';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { Message } from 'primereact/message';
import React, { useState } from "react";
import NavbarComponent from "../components/NavbarComponent";
import { FooterComponent } from "../components/FooterComponent";
import ShiftPlan from "../components/ShiftPlan";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import { rolesBodyTemplate } from "../utilities/rolesBodyTemplate";
import Remember from "../components/Remember";



/**
 * The home page of the application.
 */
const HomePage: React.FC = () => {
    const { currentUser } = useUser();
    const [showFooter, setShowFooter] = useState(true);

    // Beispiel: Prüfen, ob ShiftPlan vorhanden ist
    const handleShowFooter = (isComponentPresent: boolean) => {
        setShowFooter(!isComponentPresent);
    };

    return (
        <div>
            <NavbarComponent />
            <div className="App">
                <div className="homepage-container">
                    <div className="top-pane">
                        <Remember onMount={() => handleShowFooter(true)} onUnmount={() => handleShowFooter(false)}/>
                    </div>
                    <div className="content-pane">

                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
