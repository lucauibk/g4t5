import {Availability} from "../DTO/Availability";


export function getDummyAvailabilities(): Availability[] {
    return [
        new Availability({
            id: 1,
            userId: 101,
            startDateTime: new Date('2023-12-01T09:00:00').toISOString(),
            endDateTime: new Date('2023-12-01T17:00:00').toISOString(),
            recurring: false,
        }),
        new Availability({
            id: 2,
            userId: 102,
            startDateTime: new Date('2023-12-02T10:00:00').toISOString(),
            endDateTime: new Date('2023-12-02T18:00:00').toISOString(),
            recurring: true,
        }),
        new Availability({
            id: 3,
            userId: 103,
            startDateTime: new Date('2023-12-03T11:00:00').toISOString(),
            endDateTime: new Date('2023-12-03T19:00:00').toISOString(),
            recurring: false,
        }),
        new Availability({
            id: 4,
            userId: 101,
            startDateTime: new Date('2023-12-04T12:00:00').toISOString(),
            endDateTime: new Date('2023-12-04T20:00:00').toISOString(),
            recurring: true,
        }),
    ];
}
