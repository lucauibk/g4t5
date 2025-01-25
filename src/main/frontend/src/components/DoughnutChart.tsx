import React from "react";
import { Doughnut } from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

// Register the chart elements
ChartJS.register(CategoryScale, LinearScale, ArcElement, Title, Tooltip, Legend);

interface DoughnutChartProps {
    data: {
        absence: number;
        occupied: number;
        free: number;
    };
    date: string;
}

/**
 * DoughnutChart component
 *
 * This component renders a doughnut chart using the react-chartjs-2 library. It displays the user status
 * (absence, occupied, free) for a given date.
 *
 */
const DoughnutChart: React.FC<DoughnutChartProps> = ({ data, date }) => {
    const chartData = {
        labels: ["Absence", "Occupied", "Free"],
        datasets: [
            {
                label: "User Status",
                data: [data.absence, data.occupied, data.free],
                backgroundColor: [
                    "rgba(255, 159, 64, 0.6)",
                    "rgba(255, 99, 132, 0.6)",
                    "rgba(75, 192, 192, 0.6)",
                ],
                borderColor: [
                    "rgba(255, 159, 64, 1)",
                    "rgba(255, 99, 132, 1)",
                    "rgba(75, 192, 192, 1)",
                ],
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: "top" as const,
            },
            title: {
                display: true,
                text: `User Status am ${new Date(date).toLocaleDateString("de-DE")}`,
            },
        },
    };

    return <Doughnut data={chartData} options={chartOptions} />;
};

export default DoughnutChart;