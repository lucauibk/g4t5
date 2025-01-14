import React, { useEffect, useState } from "react";
import ShiftPlanDisplay from "./ShiftplanDisplay";
import ShiftsonDay from "./ShiftsonDay";
import { ShiftPlan, ShiftPlanStatus } from "../DTO/ShiftPlan";
import { Shift } from "../DTO/Shift";
import "../styles/ShiftPlan.css";
import axios from "axios";
import {useUser} from "../services/userservice";
// import axios from "axios"; // Commented out axios for mocking

const ShiftPlanComponent: React.FC = () => {
    const [shiftPlans, setShiftPlans] = useState<ShiftPlan[]>([]);
    const [shifts, setShifts] = useState<Shift[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);


    // Mock data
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
            userIds: [101, 102],
            startDate: "2025-01-14T08:00:00Z",
            endDate: "2025-01-14T12:00:00Z",
        }),
        new Shift({
            id: 2,
            shiftPlanId: 1,
            userIds: [103],
            startDate: "2025-01-14T12:00:00Z",
            endDate: "2025-01-14T16:00:00Z",
        }),
        new Shift({
            id: 3,
            shiftPlanId: 2,
            userIds: [104],
            startDate: "2025-01-14T16:00:00Z",
            endDate: "2025-01-14T20:00:00Z",
        }),
    ];

    const fetchShiftPlans = async () => {
        try {
            // const response = await axios.get<ShiftPlan[]>("/api/shiftPlans");
            // setShiftPlans(response.data);
            setShiftPlans(mockShiftPlans); // Use mock data
        } catch (err) {
            console.error("Error fetching shift plans:", err);
            setError("Failed to load shift plans. Please try again later.");
        }
    };

    const fetchShifts = async (userId:number) => {
        try {

            //const response = await axios.get<Shift[]>("/api/shift/${userId}");
            //setShifts(response.data);
            setShifts(mockShifts); // Use mock data
        } catch (err) {
            console.error("Error fetching shifts:", err);
            setError("Failed to load shifts. Please try again later.");
        }
    };

    const validateShiftPlan = async (shiftPlanId: number | undefined) => {
        try {
            // Mock validation response
            const isValid = mockShiftPlans.some(plan => plan.id === shiftPlanId);
            if (isValid) {
                alert(`Shift plan ${shiftPlanId} is valid.`);
            } else {
                alert(`Shift plan ${shiftPlanId} is invalid.`);
            }
        } catch (err) {
            console.error(`Error validating shift plan ${shiftPlanId}:`, err);
            alert("Failed to validate the shift plan. Please try again later.");
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            await Promise.all([fetchShiftPlans(), fetchShifts(2)]);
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
        return <div className="no-data">No shift plans available.</div>;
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
                        onClick={() => validateShiftPlan(plan.id)}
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
