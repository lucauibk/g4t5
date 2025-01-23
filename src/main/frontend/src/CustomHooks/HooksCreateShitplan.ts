import { useState, useEffect } from "react";
import {fetchDepartments} from "../utilities/DepartmentCRUD";
import {createShiftPlan} from "../utilities/ShitplanCRUD";


export const useShiftPlan = () => {
    const [departments, setDepartments] = useState<{ id: number; name: string }[]>([]);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        const loadDepartments = async () => {
            try {
                const data = await fetchDepartments();
                setDepartments(data);
            } catch (error) {
                console.error("Error loading departments:", error);
            }
        };
        loadDepartments();
    }, []);

    const handleCreateShiftPlan = async (data: { departmentId: number; weekStartDate: string }) => {
        setLoading(true);
        try {
            const requestData = {
                ...data,
                status: ["DRAFT"], // Beispielwert, je nach Anwendungslogik anpassen
                shifts: [] as [],        // Leeres Array, da zu Beginn keine Schichten vorhanden sind
            };

            await createShiftPlan(requestData);
            setSuccessMessage("Schichtplan erfolgreich erstellt!");
        } catch (error) {
            console.error("Error creating shift plan:", error);
        } finally {
            setLoading(false);
        }
    };

    return { departments, loading, successMessage, handleCreateShiftPlan };
};
