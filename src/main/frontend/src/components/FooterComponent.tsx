import React from "react";
import {useUser} from "../Contexts/AuthenticatedUserContext";
import "../styles/Footer.css"
import {rolesBodyTemplate} from "../utilities/rolesBodyTemplate";

/**
 * FooterComponent
 *
 * This component renders the footer of the application, displaying the current user's information and roles.
 *
 */
export const FooterComponent: React.FC = () => {

    // get user context
    const {currentUser} = useUser();

    return <footer>
        <span>Logged in as: {currentUser?.firstName} {currentUser?.lastName} ({currentUser?.username})</span>
        <span>Roles:&ensp; {rolesBodyTemplate(currentUser!)}</span>
    </footer>;
};