import React, { useEffect, useState } from "react";
import { Shift } from "../DTO/Shift";
import "../styles/ShiftPlan.css";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import axios from "axios";

const ShiftPlanComponent: React.FC = () => {
    const [userShifts, setUserShifts] = useState<Shift[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const {setCurrentUser } = useUser();

    const fetchCurrentUser = async () => {
        try {
            const { data } = await axios.get("api/users/me");
            setCurrentUser(data);
            return data;
        } catch (err) {
            console.error("Error fetching current user:", err);
            setError("Failed to load user data. Please login again.");
            return null;
        }
    };

    const fetchUserShifts = async (userId: number | undefined) => {
        if (userId === undefined) {
            console.error("Error: User ID is undefined.");
            setError("Failed to load shifts. User ID is missing.");
            return;
        }

        try {
            const { data } = await axios.get(`api/shift/${userId}/shifts`);
            setUserShifts(data);
        } catch (err) {
            console.error("Error fetching user shifts:", err);
            setError("Failed to load shifts. Please try again later.");
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const user = await fetchCurrentUser();
            if (user) {
                await fetchUserShifts(user.id);
            }
            setLoading(false);
        };

        fetchData();
    }, [fetchCurrentUser]);

    if (loading) {
        return <div className="loading">Loading shift data...</div>;
    }

    if (error) {
        return <div className="error-text">{error}</div>;
    }

    if (userShifts.length === 0) {
        return <div className="no-data">No shifts available for you</div>;
    }

    return (
        <div className="shift-plan-container">
            <h2 className="title">Your Shifts</h2>
            <div className="shifts-grid">
                {userShifts.map((shift) => (
                    <div key={shift.id} className="shift-card">
                        <p><strong>Start:</strong> {new Date(shift.startDate).toLocaleString()}</p>
                        <p><strong>End:</strong> {new Date(shift.endDate).toLocaleString()}</p>
                        <div>
                            <strong>Users:</strong>
                            <ul>
                                {shift.users.map((user) => (
                                    <li key={user.id}>{user.firstName}{user.lastName}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ShiftPlanComponent;
