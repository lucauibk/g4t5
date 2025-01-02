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
            managerId: 1, // Manager für das IT Department
        }),
        new Department({
            id: 2,
            name: 'HR Department',
            shiftPlanIds: [103],
            employeeIds: [204, 205],
            managerId: 1, // Manager für das HR Department
        }),
        new Department({
            id: 3,
            name: 'Finance Department',
            shiftPlanIds: [104, 105],
            employeeIds: [206, 207, 208],
            managerId: 303, // Manager für das Finance Department
        }),
        new Department({
            id: 4,
            name: 'Marketing Department',
            shiftPlanIds: [106],
            employeeIds: [209, 210],
            managerId: 304, // Manager für das Marketing Department
        }),
    ];
}