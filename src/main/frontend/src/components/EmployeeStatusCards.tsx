import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    Title,
} from 'chart.js';
//import '../styles/EmployeeStatusCards.css'; // CSS für Styling

// Registriere ChartJS-Komponenten
ChartJS.register(ArcElement, Tooltip, Legend, Title);

// Beispiel-Daten für Mitarbeiterstatus
const dailyData = [
    {
        date: '2023-12-01',
        statusCounts: { available: 5, absent: 3, assigned: 4 },
        availableEmployees: [
            { id: 101, name: 'Alice' },
            { id: 102, name: 'Bob' },
            { id: 103, name: 'Charlie' },
        ],
    },
    {
        date: '2023-12-02',
        statusCounts: { available: 4, absent: 2, assigned: 6 },
        availableEmployees: [
            { id: 104, name: 'Diana' },
            { id: 105, name: 'Eve' },
        ],

    },
    {
        date: '2023-12-02',
        statusCounts: { available: 4, absent: 2, assigned: 6 },
        availableEmployees: [
            { id: 104, name: 'Diana' },
            { id: 105, name: 'Eve' },
        ],

    },
    {
        date: '2023-12-02',
        statusCounts: { available: 4, absent: 2, assigned: 6 },
        availableEmployees: [
            { id: 104, name: 'Diana' },
            { id: 105, name: 'Eve' },
        ],

    },
    {
        date: '2023-12-02',
        statusCounts: { available: 4, absent: 2, assigned: 6 },
        availableEmployees: [
            { id: 104, name: 'Diana' },
            { id: 105, name: 'Eve' },
        ],

    },
    {
        date: '2023-12-02',
        statusCounts: { available: 4, absent: 2, assigned: 6 },
        availableEmployees: [
            { id: 104, name: 'Diana' },
            { id: 105, name: 'Eve' },
        ],

    },


];

const EmployeeStatusCards: React.FC = () => {
    return (
        <div className="status-cards-container">
            {dailyData.map((dayData, index) => (
                <div key={index} className="status-card">
                    {/* Donut-Chart */}
                    <div className="status-graph">
                        <h3>{`Status for ${dayData.date}`}</h3>
                        <Doughnut
                            data={{
                                labels: ['Available', 'Absent', 'Assigned'],
                                datasets: [
                                    {
                                        label: 'Employee Status',
                                        data: [
                                            dayData.statusCounts.available,
                                            dayData.statusCounts.absent,
                                            dayData.statusCounts.assigned,
                                        ],
                                        backgroundColor: [
                                            'rgba(75, 192, 192, 0.6)', // Available
                                            'rgba(255, 99, 132, 0.6)', // Absent
                                            'rgba(54, 162, 235, 0.6)', // Assigned
                                        ],
                                        borderColor: [
                                            'rgba(75, 192, 192, 1)',
                                            'rgba(255, 99, 132, 1)',
                                            'rgba(54, 162, 235, 1)',
                                        ],
                                        borderWidth: 1,
                                    },
                                ],
                            }}
                            options={{
                                responsive: true,
                                plugins: {
                                    legend: { position: 'bottom' },
                                    title: { display: false },
                                },
                            }}
                        />
                    </div>

                    {/* Liste der verfügbaren Mitarbeiter */}
                    <div className="status-list">
                        <h3>Available Employees</h3>
                        <div className="employee-list">
                            {dayData.availableEmployees.map(employee => (
                                <div key={employee.id} className="employee-card">
                                    <h4>{employee.name}</h4>
                                    <p>ID: {employee.id}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default EmployeeStatusCards;
