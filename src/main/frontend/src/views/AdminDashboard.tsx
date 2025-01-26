import React, { useEffect, useState } from "react";
import axios from "axios";
import NavbarComponent from "../components/NavbarComponent";
import Remember from "../components/Remember";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import DaysOverview from "../components/DaysOverview";

const AdminDashboard: React.FC = () => {
    const { currentUser } = useUser();
    const [departments, setDepartments] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);


    /**
     * Departments vom Backend laden
     */
    useEffect(() => {
        if (!currentUser?.id) return;

        // Beispiel mit axios
        axios
            .get(`/api/department/manager/${currentUser.id}`)
            .then((response) => {
                setDepartments(response.data);
            })
            .catch((err) => {
                console.error("Failed to fetch departments:", err);
                setError("Failed to load departments.");
            });
    }, [currentUser]);

    return (
        <div className="bg-customBlack-light min-h-screen text-customBlack-dark">
            <NavbarComponent />

            <div>
                {/* Falls ein Fehler beim Laden der Departments auftrat */}
                {error && (
                    <div className="text-red-500 p-4">
                        {error}
                    </div>
                )}

                {/* Nur rendern, wenn departments verfügbar sind */}
                <div>
                    <Remember

                        currentUser={currentUser}
                        departments={departments}
                    />
                </div>

                <div>
                    <DaysOverview />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
