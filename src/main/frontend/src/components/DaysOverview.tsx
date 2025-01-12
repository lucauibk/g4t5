import React, { useState, useEffect } from 'react';
import DashGraph from "./DashGraph";
import { Absence } from "../DTO/Absence";
import { Userx } from "../DTO/Userx";
import {Shift} from "../DTO/Shift";
import {ShiftPlan} from "../DTO/ShiftPlan";

const DaysOverview: React.FC = () => {
    // Initiales Startdatum der ersten Woche
    const [currentWeekStart, setCurrentWeekStart] = useState<Date>(new Date('2025-01-01'));
    const [freeUsers, setFreeUsers] = useState<Userx[]>([]); // Liste der freien Mitarbeiter
    const [allUsers, setAllUsers] = useState<Userx[]>([]); // Alle Mitarbeiter
    const [absences, setAbsences] = useState<Absence[]>([]); // Abwesenheiten
    const [shifts, setShifts] = useState<Shift[]>([]); // Schichten
    // Funktion, um die Wochentage basierend auf dem Startdatum zu berechnen
    const generateWeekDates = (start: Date): string[] => {
        const dates: string[] = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date(start);
            date.setDate(start.getDate() + i);
            dates.push(date.toISOString().split('T')[0]); // Format: YYYY-MM-DD
        }
        return dates;
    };

    // Aktuelle Woche berechnen
    const weekDates = generateWeekDates(currentWeekStart);

    // Handler für den Wechsel der Woche
    const changeWeek = (direction: 'previous' | 'next') => {
        const newWeekStart = new Date(currentWeekStart);
        if (direction === 'next') {
            newWeekStart.setDate(newWeekStart.getDate() + 7); // Nächste Woche
        } else {
            newWeekStart.setDate(newWeekStart.getDate() - 7); // Vorherige Woche
        }
        setCurrentWeekStart(newWeekStart);
    };

    useEffect(() => {
        async function fetchData() {
            try {
                // Fetch alle Abwesenheiten
                const absencesResponse = await fetch('/api/absences');
                const absencesData: Absence[] = await absencesResponse.json();
                setAbsences(absencesData);

                // Fetch alle Benutzer
                const usersResponse = await fetch('/api/users');
                const usersData: Userx[] = await usersResponse.json();
                setAllUsers(usersData);
                const shiftsResponse = await fetch('/api/shifts');
                const shiftsData: Shift[] = await shiftsResponse.json();

                const shiftPlansResponse = await fetch('/api/shiftplans');
                const shiftPlansData: ShiftPlan[] = await shiftPlansResponse.json();


                const shiftsWithPlans = shiftsData.map((shift) => {
                    const shiftPlan = shiftPlansData.find((plan) => plan.id === shift.shiftPlanId);
                    return {
                        ...shift,
                        shiftPlan,
                        toJSON() {
                            return {
                                id: this.id,
                                shiftPlanId: this.shiftPlanId,
                                startDate: this.startDate,
                                endDate: this.endDate,
                                userIds: this.userIds,
                            };
                        },
                    };
                });

                setShifts(shiftsWithPlans);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        }

        fetchData();
    }, []);

    useEffect(() => {
        // Berechne freie Mitarbeiter für den ausgewählten Tag
        const targetDate = currentWeekStart; // Datum der aktuellen Woche
        const freeUsers = allUsers.filter((user) => {
            const isAbsent = absences.some(
                (absence) =>
                    absence.userId === user.id &&
                    new Date(absence.startDateTime).toDateString() === targetDate.toDateString()
            );
            const isOccupied = user.occupied.includes(targetDate.getDay());
            return !isAbsent && !isOccupied; // Weder abwesend noch beschäftigt
        });
        setFreeUsers(freeUsers);
    }, [currentWeekStart, allUsers, absences]);

    return (
        <div>
            {/* Buttons für den Wochenwechsel */}
            <div className="flex justify-between items-center mb-4">
                <button
                    onClick={() => changeWeek('previous')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
                >
                    Previous Week
                </button>
                <h2 className="text-lg font-semibold">
                    Week of {currentWeekStart.toISOString().split('T')[0]}
                </h2>
                <button
                    onClick={() => changeWeek('next')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
                >
                    Next Week
                </button>
            </div>

            {/* Grid mit Graphen für die Woche */}
            {/* Grid mit Graphen und Schichtplänen */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-x-4 gap-y-4 bg-blue p-4">
                {weekDates.map((date) => {
                    // Filter Schichten für den aktuellen Tag
                    const shiftsForDay = shifts.filter(
                        (shift) =>
                            new Date(shift.startDate).toDateString() ===
                            new Date(date).toDateString()
                    );

                    return (
                        <div key={date} className="hide-scrollbar pt-10 rounded-lg shadow-2xl bg-white p-6">
                            {/* Graph für den Tag */}
                            <DashGraph date={date} />

                            {/* Schichtplan für den Tag */}
                            <div className="mt-4">
                                <h3 className="text-lg font-semibold">Shift Plan</h3>
                                {shiftsForDay.map((shift) => (
                                    <li key={shift.id}>
                                        <span className="font-bold">Department:</span>  <br />
                                        <span className="font-bold">Time:</span>{' '}
                                        {new Date(shift.startDate).toLocaleTimeString()} -{' '}
                                        {new Date(shift.endDate).toLocaleTimeString()}
                                    </li>
                                ))}

                                ) : (
                                    <p className="text-gray-600">No shifts for this day.</p>
                                )
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Liste der freien Mitarbeiter */}
            {/*} <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Free Employees on {currentWeekStart.toDateString()}</h3>
                <ul className="list-disc ml-6">
                    {freeUsers.length > 0 ? (
                        freeUsers.map((user) => (
                            <li key={user.id} className="text-lg">
                                {user.fullName}
                            </li>
                        ))
                    ) : (
                        <p className="text-lg text-gray-600">No free employees on this day.</p>
                    )}
                </ul>
            </div> */}


        </div>
    );
};

export default DaysOverview;
