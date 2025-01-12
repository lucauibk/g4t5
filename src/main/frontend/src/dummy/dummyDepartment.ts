import {Department} from "../DTO/Department";

/**
 * Generate dummy departments for testing
 * @returns Array of Department instances
 */
export function getUpdatedDummyDepartments(): Department[] {
    return [
        new Department({
            id: 1,
            name: 'IT Department',
            shiftPlanIds: [101, 102],
            employeeIds: [201, 202, 203],
            managerId: 1,
        }),
        new Department({
            id: 2,
            name: 'HR Department',
            shiftPlanIds: [103],
            employeeIds: [204, 205],
            managerId: 1,
        }),
        new Department({
            id: 3,
            name: 'Finance Department',
            shiftPlanIds: [104, 105],
            employeeIds: [206, 207, 208],
            managerId: 303,
        }),
        new Department({
            id: 4,
            name: 'Marketing Department',
            shiftPlanIds: [106],
            employeeIds: [209, 210],
            managerId: 304,
        }),
    ];
}