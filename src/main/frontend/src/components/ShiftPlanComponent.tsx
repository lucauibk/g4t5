import React, { useEffect, useState } from "react";
import ShiftPlanDisplay from "./ShiftplanDisplay";
import ShiftsonDay from "./ShiftsonDay";
import { ShiftPlan, ShiftPlanStatus } from "../DTO/ShiftPlan";
import { Shift } from "../DTO/Shift";
import "../styles/ShiftPlan.css";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import axios from "axios";
import { API_BASE_URL } from "../config/config";
import { Userx } from "../DTO/Userx";

const ShiftPlanComponent: React.FC = () => {
    const [shiftPlans, setShiftPlans] = useState<ShiftPlan[]>([]);
    const [shifts, setShifts] = useState<Shift[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const { currentUser, setCurrentUser } = useUser();

    const mockShiftPlans: ShiftPlan[] = [
        new ShiftPlan({
            id: 1,
            departmentId: 101,
            status: [ShiftPlanStatus.DRAFT],
            shifts: [1, 2],
            weekStartDate: "2025-01-14",
        }),
        new ShiftPlan({
            id: 2,
            departmentId: 102,
            status: [ShiftPlanStatus.APPROVED],
            shifts: [3],
            weekStartDate: "2025-01-14",
        }),
    ];

    const mockShifts: Shift[] = [
        new Shift({
            id: 1,
            shiftPlanId: 1,
            userIds: [1, 102],
            startDate: "2025-01-15T08:00:00Z",
            endDate: "2025-01-15T12:00:00Z",
        }),
        new Shift({
            id: 2,
            shiftPlanId: 1,
            userIds: [2,3],
            startDate: "2025-01-14T12:00:00Z",
            endDate: "2025-01-14T16:00:00Z",
        }),
        new Shift({
            id: 3,
            shiftPlanId: 2,
            userIds: [3,5,1],
            startDate: "2025-01-14T16:00:00Z",
            endDate: "2025-01-14T20:00:00Z",
        }),
    ];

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
            const userShiftIds = mockShifts
                .filter((shift) => shift.userIds.includes(userId))
                .map((shift) => shift.id);

            const filteredPlans = mockShiftPlans.filter((plan) =>
                plan.shifts.some((shiftId) => userShiftIds.includes(shiftId))
            );

            setShiftPlans(filteredPlans);
        } catch (err) {
            console.error("Error fetching shift plans:", err);
            setError("Failed to load shift plans. Please try again later.");
        }
    };

    const fetchShifts = async (userId: number | undefined) => {
        if (userId === undefined) {
            console.error("Error: User ID is undefined.");
            setError("Failed to load shifts. User ID is missing.");
            return;
        }

        try {
            const userShifts = mockShifts.filter((shift) =>
                shift.userIds.includes(userId)
            );
            setShifts(userShifts);
        } catch (err) {
            console.error("Error fetching shifts:", err);
            setError("Failed to load shifts. Please try again later.");
        }
    };


    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const user = await fetchCurrentUser();
            if (user) {
                await Promise.all([fetchShiftPlans(user.id), fetchShifts(user.id)]);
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
                    <button
                        onClick={() => alert(`Shift plan ${plan.id} validated!`)}
                        className="validate-button"
                    >
                        Validate Shift Plan
                    </button>
                </div>
            ))}
            <ShiftsonDay date={new Date().toISOString()} />
        </div>
    );
};

export default ShiftPlanComponent;
