import React, {useEffect} from "react";

import {useUser} from "../Contexts/AuthenticatedUserContext";
import "../styles/Remember.css"
import {rolesBodyTemplate} from "../utilities/rolesBodyTemplate";
import {UserDTO} from "../DTO/Userx";
import DashGraph from "./DashGraph";

const Remember: React.FC<{ onMount?: () => void; onUnmount?: () => void }> = ({ onMount, onUnmount }) => {
    useEffect(() => {
        onMount?.();
        return () => {
            onUnmount?.();
        };
    }, [onMount, onUnmount]);
    const {currentUser} = useUser();
    const isAdmin = currentUser?.roles.some(role => role.toLowerCase() === 'admin');
    return (
        <div className="remember-container">
            <div className="graph-section">

                {isAdmin &&<DashGraph/>}
            </div>
            <div className="info-section">
                <h1 className="welcome-text">Welcome Back, {currentUser?.firstName}!</h1>
                <div className="roles-list">
                    {currentUser?.roles.map((role, index) => (
                        <div key={index} className="role-item">
                            <p>{role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Remember;