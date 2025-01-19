import React, { useEffect, useState } from "react";
import ShiftPlanDisplay from "./ShiftplanDisplay";
import { ShiftPlan} from "../DTO/ShiftPlan";
import { Shift } from "../DTO/Shift";
import "../styles/ShiftPlan.css";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import axios from "axios";
import { Userx } from "../DTO/Userx";

const ShiftPlanComponent: React.FC = () => {
    const [shiftPlans, setShiftPlans] = useState<ShiftPlan[]>([]);
    const [shifts, setShifts] = useState<Shift[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const { currentUser, setCurrentUser } = useUser();

    const fetchCurrentUser = async () => {
        try {
            const { data } = await axios.get("api/users/me");
            const user = new Userx(data);
            setCurrentUser(user);
            return user;
        } catch (err) {
            console.error("Error fetching current user:", err);
            setError("Failed to load user data. Please login again.");
            return null;
        }
    };

    const fetchShiftPlans = async (userId: number | undefined) => {
        if (userId === undefined) {
            console.error("Error: User ID is undefined.");
            setError("Failed to load shift plans. User ID is missing.");
            return;
        }

        try {
            const { data: allShiftPlans } = await axios.get("api/shiftPlans");
            const allShifts: Shift[] = allShiftPlans.flatMap((plan: ShiftPlan) => plan.shifts);

            const userShiftIds = allShifts
                .filter((shift: Shift) => Array.isArray(shift.userIds) && shift.userIds.includes(userId))
                .map((shift: Shift) => shift.id);


            const filteredPlans = allShiftPlans.filter((plan: ShiftPlan) =>
                plan.shifts.some((shiftId: number) => userShiftIds.includes(shiftId))
            );

            setShiftPlans(filteredPlans);
            setShifts(allShifts);
        } catch (err) {
            console.error("Error fetching shift plans:", err);
            setError("Failed to load shift plans. Please try again later.");
        }
    };


    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const user = await fetchCurrentUser();
            if (user) {
                await Promise.all([fetchShiftPlans(user.id)]);
            }
            setLoading(false);
        };

        fetchData();
    }, []);

    if (loading) {
        return <div className="loading">Loading shift data...</div>;
    }

    if (error) {
        return <div className="error-text">{error}</div>;
    }

    if (shiftPlans.length === 0) {
        return <div className="no-data">No shift plans available</div>;
    }

    return (
        <div className="shift-plan-container">
            <h2 className="title">Your Shift Plans</h2>
            {shiftPlans.map((plan) => (
                <div key={plan.id} className="shift-plan">
                    <ShiftPlanDisplay
                        shiftPlan={plan}
                        shifts={shifts.filter((shift) => plan.shifts.includes(shift.id as number))}
                    />
                </div>
            ))}
        </div>
    );
};

export default ShiftPlanComponent;
