import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// Chart.js-Module registrieren
ChartJS.register(ArcElement, Tooltip, Legend);

const DonutChart: React.FC = () => {
    const data = {
        labels: ['Admins', 'Managers', 'Employees'],
        datasets: [
            {
                label: 'User Roles Distribution',
                data: [10, 15, 30], // Anzahl pro Kategorie
                backgroundColor: [
                    '#ff6384', // Rot
                    '#36a2eb', // Blau
                    '#cc65fe', // Lila
                ],
                borderColor: [
                    '#ff6384',
                    '#36a2eb',
                    '#cc65fe',
                ],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom' as const,
            },
            tooltip: {
                enabled: true,
            },
        },
    };

    return (
        <div style={{ width: '400px', height: '400px', margin: '0 auto' }}>
            <Doughnut data={data} options={options} />
        </div>
    );
};

export default DonutChart;
