import {Shift} from "../DTO/Shift";

export function generateDummyShifts(weekStartDate: string, shiftPlanId: number): Shift[] {
    const employees = [
        [101, 102], // Pair 1
        [103, 104], // Pair 2
    ];

    const shifts: Shift[] = [];
    const startOfWeek = new Date(weekStartDate);

    for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        const currentDay = new Date(startOfWeek);
        currentDay.setDate(startOfWeek.getDate() + dayOffset);

        const date = currentDay.toISOString().split('T')[0]; // Format: YYYY-MM-DD

        // First shift: 8:00 AM to 12:00 PM
        shifts.push(
            new Shift({
                id: dayOffset * 2 + 1,
                shiftPlanId: shiftPlanId,
                userIds: employees[0],
                startDate: `${date}T08:00:00Z`,
                endDate: `${date}T12:00:00Z`,
            })
        );

        // Second shift: 1:00 PM to 4:00 PM
        shifts.push(
            new Shift({
                id: dayOffset * 2 + 2,
                shiftPlanId: shiftPlanId,
                userIds: employees[1],
                startDate: `${date}T13:00:00Z`,
                endDate: `${date}T16:00:00Z`,
            })
        );
    }

    return shifts;
}
