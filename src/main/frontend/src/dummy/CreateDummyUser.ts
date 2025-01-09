

import {Day, Userx, UserxRole} from "../DTO/Userx";
import {Shift} from "../DTO/Shift";
import {ShiftPlan, ShiftPlanStatus} from "../DTO/ShiftPlan";


function createDummyUsers(): Userx[] {
    return [
        new Userx({
            id: 101,
            username: 'johndoe',
            password: 'password123',
            firstName: 'John',
            lastName: 'Doe',
            email: 'johndoe@example.com',
            phone: '123-456-7890',
            enabled: true,
            roles: [UserxRole.EMPLOYEE],
            departmentId: 1,
            availabilities: [],
            shifts: [],
            occupied: [Day.Monday, Day.Wednesday],
            createDate: new Date(),
            updateDate: new Date(),
        }),
        new Userx({
            id: 102,
            username: 'janedoe',
            password: 'password123',
            firstName: 'Jane',
            lastName: 'Doe',
            email: 'janedoe@example.com',
            phone: '987-654-3210',
            enabled: true,
            roles: [UserxRole.EMPLOYEE],
            departmentId: 1,
            availabilities: [],
            shifts: [],
            occupied: [Day.Tuesday, Day.Thursday],
            createDate: new Date(),
            updateDate: new Date(),
        }),
    ];
}
function assignShiftsToUsers(users: Userx[], weekStartDate: string, shiftPlanId: number): { shiftPlan: ShiftPlan; shifts: Shift[] } {
    if (users.length < 2) {
        throw new Error('Insufficient users to assign shifts. At least two users are required.');
    }

    const shifts: Shift[] = [];
    const shiftPlan = new ShiftPlan({
        id: shiftPlanId,
        departmentId: users[0].departmentId!, // Assuming all users belong to the same department
        status: [ShiftPlanStatus.DRAFT],
        shifts: [],
        weekStartDate: weekStartDate,
    });

    const startOfWeek = new Date(weekStartDate);

    for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        const currentDay = new Date(startOfWeek);
        currentDay.setDate(startOfWeek.getDate() + dayOffset);
        const date = currentDay.toISOString().split('T')[0];

        // Morning shift (8:00 AM to 12:00 PM) assigned to the first user
        const morningShift = new Shift({
            id: dayOffset * 2 + 1,
            shiftPlanId: shiftPlan.id!,
            userIds: [users[0].id!],
            startDate: `${date}T08:00:00Z`,
            endDate: `${date}T12:00:00Z`,
        });
        shifts.push(morningShift);

        // Afternoon shift (1:00 PM to 4:00 PM) assigned to the second user
        const afternoonShift = new Shift({
            id: dayOffset * 2 + 2,
            shiftPlanId: shiftPlan.id!,
            userIds: [users[1].id!],
            startDate: `${date}T13:00:00Z`,
            endDate: `${date}T16:00:00Z`,
        });
        shifts.push(afternoonShift);

        // Update users with shift IDs
        if (users[0].shifts) {
            users[0].shifts.push(morningShift.id!);
        } else {
            users[0].shifts = [morningShift.id!];
        }

        if (users[1].shifts) {
            users[1].shifts.push(afternoonShift.id!);
        } else {
            users[1].shifts = [afternoonShift.id!];
        }
    }

    // Add all shifts to the shift plan
    shiftPlan.shifts = shifts.map(shift => shift.id!);

    return { shiftPlan, shifts };
}


