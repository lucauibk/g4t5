import React, { useState, useEffect } from "react";
import DepSelector from "../components/DepSelector";
import ShitplanCRUD from "../utilities/ShitplanCRUD";
import ShiftCalendar from "../components/ShiftCalender";
import { fetchDepartmentsForManager } from "../utilities/DepartmentCRUD";
import {useUser} from "../Contexts/AuthenticatedUserContext";
import {ZIndexUtils} from "primereact/utils";
import getCurrent = ZIndexUtils.getCurrent;

const ManagerCalender: React.FC = () => {
    const [departments, setDepartments] = useState<{ id: number; name: string }[]>([]);
    const [selectedDepartment, setSelectedDepartment] = useState<number | null>(null);
    const [shiftPlans, setShiftPlans] = useState<
        { id: number; startDate: string; endDate: string; users: { id: number; firstName: string; lastName: string }[] }[]
    >([]);
    const {currentUser} = useUser();

    useEffect(() => {
        const loadDepartments = async () => {
            // Überprüfen, ob currentUser und currentUser.id existieren
            if (!currentUser || !currentUser.id) {
                console.error("Benutzer oder Benutzer-ID fehlt");
                return;
            }

            try {
                const data = await fetchDepartmentsForManager(currentUser.id); // Direkt die ID übergeben
                setDepartments(data);
                if (data.length > 0) setSelectedDepartment(data[0].id);
            } catch (error) {
                console.error("Fehler beim Laden der Abteilungen:", error);
            }
        };

        loadDepartments();
    }, [currentUser]);

    useEffect(() => {
        if (selectedDepartment) {
            const loadShiftPlans = async () => {
                const plans = await ShitplanCRUD.getShiftPlans(selectedDepartment);

                const transformedPlans = plans.flatMap((plan) =>
                    plan.shifts.map((shift) => ({
                        id: shift.id ?? -1, // Fallback auf -1, falls `id` undefined ist
                        startDate: shift.startDate,
                        endDate: shift.endDate,
                        users: shift.users.map((user) => ({
                            id: user.id ?? -1, // Fallback auf -1, falls `id` undefined ist
                            firstName: user.firstName,
                            lastName: user.lastName,
                        })),
                    }))
                );

                setShiftPlans(transformedPlans);
            };

            loadShiftPlans();
        }
    }, [selectedDepartment]);


    return (
        <div className="p-4">
            <h1 className="text-xl font-bold mb-4">Manager Dashboard</h1>
            <DepSelector
                departments={departments}
                selectedDepartment={selectedDepartment}
                onChange={setSelectedDepartment}
            />
            {selectedDepartment && <ShiftCalendar shiftPlans={shiftPlans} />}
        </div>
    );
};

export default ManagerCalender;
