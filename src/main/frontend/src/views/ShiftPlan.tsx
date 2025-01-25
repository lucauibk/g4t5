import React, { useEffect, useState } from "react";
import { Shift } from "../DTO/Shift";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import { fetchCurrentUser, fetchUserShifts } from "../services/ShiftService";
import ShiftCard from "../components/ShiftCardComponent";
import "../styles/ShiftPlan.css";
import NavbarComponent from "../components/NavbarComponent";

const ShiftPlanComponent: React.FC = () => {
    const [userShifts, setUserShifts] = useState<Shift[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const { setCurrentUser } = useUser();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const user = await fetchCurrentUser();
                setCurrentUser(user);
                const shifts = await fetchUserShifts(user.id);
                setUserShifts(shifts);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [setCurrentUser]);

    if (loading) return <div className="loading">Loading shift data...</div>;
    if (error) return <div className="error-text">{error}</div>;
    if (userShifts.length === 0) return <div className="no-data">No shifts available for you</div>;

    return (
        <div> <NavbarComponent/>
            <div className="shift-plan-container">
                <h2 className="title">Your Shifts</h2>
                <div className="shifts-grid">
                    {userShifts.map((shift) => (
                        <ShiftCard key={shift.id} shift={shift} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShiftPlanComponent;
