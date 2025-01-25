import { Navigate, Outlet } from "react-router-dom";
import { LoginsRoute } from "../routes";
import React, { useEffect, useState } from "react";
import { useUser } from "../Contexts/AuthenticatedUserContext";

import { ProgressSpinner } from "primereact/progressspinner";

import { API_BASE_URL, AUTH_STATUS } from "../config/config";
import { UserxRole } from "../DTO/Userx";

interface PrivateRouteProps {
    requiredRoles?: UserxRole[];
}

/**
 * PrivateRoute component
 *
 * This component protects routes that require authentication and specific user roles.
 * It checks the user's authentication status and roles before rendering the child components.
 *
 */
const PrivateRoute: React.FC<PrivateRouteProps> = ({ requiredRoles }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(AUTH_STATUS.UNKNOWN);
    const { currentUser } = useUser();

    useEffect(() => {
        const checkAuthentication = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/users/authenticated`, {
                    method: "GET",
                    credentials: "include",
                });

                if (response.status === 200) {
                    setIsAuthenticated(AUTH_STATUS.AUTHENTICATED);
                } else {
                    setIsAuthenticated(AUTH_STATUS.UNAUTHENTICATED);
                }
            } catch (error: any) {
                console.warn("Backend not available:", error);
                setIsAuthenticated(AUTH_STATUS.UNAUTHENTICATED);
            }
        };

        checkAuthentication();
    }, []);

    if (isAuthenticated === AUTH_STATUS.UNKNOWN) {
        return <ProgressSpinner />;
    }

    if (isAuthenticated === AUTH_STATUS.UNAUTHENTICATED) {
        return <Navigate to={LoginsRoute.url} />;
    }

    if (requiredRoles && currentUser) {
        const hasRequiredRole = requiredRoles.some((role) => currentUser.roles.includes(role));
        if (!hasRequiredRole) {
            return <Navigate to="/" />;
        }
    }

    return <Outlet />;
};

export default PrivateRoute;