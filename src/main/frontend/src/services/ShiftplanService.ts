import { useState, useEffect } from "react";
import {ShiftPlan} from "../DTO/ShiftPlan";
import {Absence} from "../DTO/Absence";
import {Userx} from "../DTO/Userx";
import ShiftplanCRUD from "../utilities/ShitplanCRUD";
import DepartmentCRUD from "../utilities/DepartmentCRUD";
import AbsenceCRUD from "../utilities/AbsenceCRUD";


export const useShiftPlanData = (departmentId: number, startDate: string) => {
    const [shiftPlans, setShiftPlans] = useState<ShiftPlan[]>([]);
    const [users, setUsers] = useState<Userx[]>([]);
    const [absences, setAbsences] = useState<Absence[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const [shiftPlansData, usersData, absencesData] = await Promise.all([
                    ShiftplanCRUD.fetchShiftsForDepartment(departmentId),
                    DepartmentCRUD.getDepartmentUsers(departmentId),
                    AbsenceCRUD.getAbsences(),
                ]);

                setShiftPlans(shiftPlansData);
                setUsers(usersData);
                setAbsences(absencesData);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [departmentId, startDate]);

    return { shiftPlans, users, absences, loading };
};
