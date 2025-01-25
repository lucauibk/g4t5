import React, { useRef, useState, useEffect } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ChartData,
    ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import useAbsenceData from "../CustomHooks/useAbsenceData";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type BarChartData = ChartData<"bar", number[], string>;

/**
 * AbsenceBarChart component
 *
 * This component renders a bar chart displaying the number of absences per employee.
 * It uses the react-chartjs-2 library to create the chart and a custom hook, useAbsenceData,
 * to fetch the necessary data.
 *
 */
const AbsenceBarChart: React.FC = () => {
    const { availabilityCounts, lastNames, error } = useAbsenceData();
    const chartRef = useRef<ChartJS<"bar">>(null);

    // Keep final chart data in state
    const [chartData, setChartData] = useState<BarChartData>({
        labels: [],
        datasets: [],
    });

    // Basic Chart.js options for responsiveness
    const chartOptions: ChartOptions<"bar"> = {
        responsive: true,
        maintainAspectRatio: false, // Allows the chart to stretch
        plugins: {
            legend: {
                position: "top",
            },
            title: {
                display: true,
                text: "Absences per Employee",
            },
        },
    };

    useEffect(() => {
        if (!chartRef.current) return;
        const chartInstance = chartRef.current;
        const canvas = chartInstance.canvas;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Build a gradient for the bars
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, "rgba(75, 192, 192, 1)");
        gradient.addColorStop(1, "rgba(75, 192, 192, 0.2)");

        // Prepare labels and data
        const labels = Object.keys(availabilityCounts).map(
            (userId) => lastNames.get(Number(userId)) || "Unknown"
        );
        const dataValues = Object.values(availabilityCounts);

        setChartData({
            labels,
            datasets: [
                {
                    label: "Number of Absences",
                    data: dataValues,
                    backgroundColor: gradient,
                    borderColor: "rgba(75, 192, 192, 1)",
                    borderWidth: 1,
                },
            ],
        });
    }, [availabilityCounts, lastNames]);

    // Handling error or no data cases
    if (error) {
        return <div className="text-red-500">{error}</div>;
    }
    if (Object.keys(availabilityCounts).length === 0) {
        return <div>No availabilities to display.</div>;
    }

    return (
        // Parent container: let it fill the width (w-full) and set a height (h-96 or something).
        <div className="w-full h-96">
            <Bar ref={chartRef} data={chartData} options={chartOptions} />
        </div>
    );
};

export default AbsenceBarChart;