import React, {useEffect, useState} from "react";
import {ShiftPlan, ShiftPlanStatus} from "../DTO/ShiftPlan";
import "../styles/Shiftplan.css"

const ShiftPlans: React.FC = () => {
    const [shiftPlans, setShiftPlans] = useState<ShiftPlan[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchShiftPlans = async () => {
            try {
                // API-Call auskommentiert und durch Mock-Daten ersetzt
                // const response = await axios.get<ShiftPlan[]>("/api/shift/user{id}");
                // const data = response.data.map(ShiftPlan.fromJSON);

                // Mock-Daten für Testzwecke
                const mockData: ShiftPlan[] = [
                    new ShiftPlan({
                        id: 1,
                        departmentId: 101,
                        status: [ShiftPlanStatus.DRAFT],
                        shifts: [1, 2, 3],
                        weekStartDate: "2025-01-15",
                    }),
                    new ShiftPlan({
                        id: 2,
                        departmentId: 102,
                        status: [ShiftPlanStatus.APPROVED],
                        shifts: [4, 5],
                        weekStartDate: "2025-01-22",
                    }),
                ];

                setShiftPlans(mockData);
            } catch (err) {
                console.error("Error fetching user's shift plans:", err);
                setError("Failed to load shift plans. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchShiftPlans();
    }, []);

    if (loading) {
        return <div>Loading shift plans...</div>;
    }

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    if (shiftPlans.length === 0) {
        return <div className="text-gray-600">No shift plans available.</div>;
    }

    return (
        <div className="shift-plans-container">
            <h2 className="title">Your Shift Plans</h2>
            <div className="shift-plans-grid">
                {shiftPlans.map((plan) => (
                    <div key={plan.id} className="shift-plan-card">
                        <h3 className="shift-plan-title">
                            Department ID: {plan.departmentId}
                        </h3>
                        <p>
                            <strong>Status:</strong> {plan.status.join(", ")}
                        </p>
                        <p>
                            <strong>Week Start Date:</strong> {new Date(plan.weekStartDate).toLocaleDateString()}
                        </p>
                        <p>
                            <strong>Number of Shifts:</strong> {plan.shifts.length}
                        </p>
                        <ul className="shift-list">
                            {plan.shifts.map((shiftId) => (
                                <li key={shiftId} className="shift-item">
                                    Shift ID: {shiftId}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ShiftPlans;