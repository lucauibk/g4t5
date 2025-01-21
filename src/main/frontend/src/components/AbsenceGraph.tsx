import React from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import useAbsenceData from "../CustomHooks/useAbsenceData";


ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AbsenceBarChart: React.FC = () => {
    const { availabilityCounts, lastNames, error } = useAbsenceData();

    if (error) {
        return <div className="text-red-500">{error}</div>;
    }

    if (Object.keys(availabilityCounts).length === 0) {
        return <div>No availabilities to display.</div>;
    }

    const chartData = {
        labels: Object.keys(availabilityCounts).map(
            (userId) => lastNames.get(Number(userId)) || "Unknown"
        ),
        datasets: [
            {
                label: "Number of Absences",
                data: Object.values(availabilityCounts),
                backgroundColor: "rgba(75, 192, 192, 0.6)",
                borderColor: "rgba(75, 192, 192, 1)",
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "top" as const,
            },
            title: {
                display: true,
                text: "Absences per Employee",
            },
        },
    };

    return (
        <div style={{ height: "400px" }}>
            <Bar data={chartData} options={chartOptions} />
        </div>
    );
};

export default AbsenceBarChart;
