import React, { useState } from "react";
import "../styles/Calendar.css";

/*const Calendar: React.FC = () => {
    const daysOfWeek = ["Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa.", "So."];
    const timeSlots = [
        {
            area: "Bereich 1",
            slots: ["08:00 - 16:00"],
            person: "Aanna Meier",
            color: "green",
        },
        {
            area: "Bereich 2",
            slots: ["08:00 - 16:00"],
            person: "Ellen Bader",
            color: "cyan",
        },
        {
            area: "Bereich 3",
            slots: ["08:00 - 16:00", "16:15 - 20:00"],
            person: "Nicole Bosch",
            color: "pink",
        },
    ];

    return (
        <div className="schedule-calendar">
            <div className="calendar-header">
                <div className="actions">
                    <button>Veröffentlichen</button>
                    <button>KW 44</button>
                </div>
            </div>

            <div className="days-of-week">
                {daysOfWeek.map((day, index) => (
                    <div className="day" key={index}>
                        {day}
                    </div>
                ))}
            </div>

            <div className="time-slots">
                {timeSlots.map((timeSlot, index) => (
                    <div key={index} className="area">
                        <h3>{timeSlot.area}</h3>
                        <div className="day-slots">
                            {daysOfWeek.map((_, dayIndex) => (
                                <div className="slot-container" key={dayIndex}>
                                    {timeSlot.slots.map((slot, slotIndex) => (
                                        <div
                                            className={`slot ${timeSlot.color}`}
                                            key={slotIndex}
                                        >
                                            <div>{slot}</div>
                                            <div>{timeSlot.person}</div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};*/

export const shifts = [
    {
        category: "Service",
        people: [
            { name: "Andrea Aachen", shifts: ["06:00", "10:00", "16:00", "", "10:00"] },
            { name: "Karoline Berger", shifts: ["", "10:00", "16:00", "10:00", ""] },
        ],
    },
    {
        category: "Kiosk",
        people: [
            { name: "Linus Dahl", shifts: ["06:00", "", "16:00", "", "10:00"] },
            { name: "Sabrina Weissly", shifts: ["10:00", "06:00", "", "10:00", ""] },
        ],
    },
    {
        category: "McCafe",
        people: [
            { name: "Jacob Flügel", shifts: ["", "10:00", "16:00", "", "10:00"] },
        ],
    },
    {
        category: "Mgmt",
        people: [
            { name: "Kurt Demmayer", shifts: ["06:00", "10:00", "16:00", "06:00", ""] },
        ],
    },
];

interface HeaderProps {
    dates: string[];
}

const CalendarHeader: React.FC<HeaderProps> = ({ dates }) => {
    return (
        <div className="calendar-header">
            <div className="name-header">Name</div>
            {dates.map((date, index) => (
                <div key={index} className="date-header">
                    {date}
                </div>
            ))}
        </div>
    );
};

interface PersonRowProps {
    name: string;
    shifts: string[];
}

const PersonRow: React.FC<PersonRowProps> = ({ name, shifts }) => {
    return (
        <div className="person-row">
            <div className="person-name">{name}</div>
            {shifts.map((shift, index) => (
                <Shift key={index} time={shift} />
            ))}
        </div>
    );
};

interface ShiftProps {
    time: string;
}

const Shift: React.FC<ShiftProps> = ({ time }) => {
    return (
        <div className={`shift-cell ${time ? "active" : "inactive"}`}>
            {time}
        </div>
    );
};

const Calendar: React.FC = () => {
    const dates = ["Mon 20", "Tue 21", "Wed 22", "Thu 23", "Fri 24"];

    return (
        <div className="calendar-container">
            <CalendarHeader dates={dates} />
            <div className="calendar-body">
                {shifts.map((group, index) => (
                    <div key={index}>
                        <h3 className="category-title">{group.category}</h3>
                        {group.people.map((person, i) => (
                            <PersonRow key={i} name={person.name} shifts={person.shifts} />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Calendar;
