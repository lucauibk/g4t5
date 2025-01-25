import { Shift } from "../DTO/Shift";
import { ShiftPlan } from "../DTO/ShiftPlan";

export const filterShiftsByDate = (shifts: Shift[], date: string): Shift[] => {
    const targetDate = new Date(date).toISOString().split("T")[0];
    return shifts.filter((shift) => {
        const shiftDate = new Date(shift.startDate).toISOString().split("T")[0];
        return shiftDate === targetDate;
    });
};

// E.g. in ShiftUtils.ts
export const groupShiftsByDepartment = (
    shifts: Shift[],
    shiftPlans: ShiftPlan[]
): Record<string, Shift[]> => {

    // Make a lookup that maps shiftPlanId -> departmentName
    const departmentMap = shiftPlans.reduce<Record<number, string>>((acc, plan) => {
        acc[plan.id!] = `Department ${plan.departmentId}`;
        return acc;
    }, {});

    return shifts.reduce<Record<string, Shift[]>>((acc, shift) => {
        const departmentName = departmentMap[shift.shiftPlanId] || "Unknown Department";
        if (!acc[departmentName]) {
            acc[departmentName] = [];
        }
        acc[departmentName].push(shift);
        return acc;
    }, {});
};

