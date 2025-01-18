import React from "react";

interface Shift {
    day: number; // Tag 0-6 (Montag bis Sonntag)
    shift: number; // Schichtnummer 0-5 (0-4 Uhr, 4-8 Uhr, ...)
    filledHours: number; // Belegte Stunden (0-4)
}

interface ShiftPlanProps {
    shifts: Shift[]; // Array von Schichten
}

const PreviousShiftplan: React.FC<ShiftPlanProps> = ({ shifts }) => {
    const days = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

    const calculateFill = (filledHours: number) => `${(filledHours / 4) * 100}%`;

    return (
        <div
            className="grid gap-2 p-4"
            style={{
                gridTemplateColumns: "repeat(7, 1fr)", // 7 Spalten (Tage)
                gridTemplateRows: "repeat(6, 1fr)", // 6 Zeilen (4-Stunden-Schichten)
                width: "100%", // Sicherstellen, dass das Layout den verfügbaren Platz nutzt
                maxWidth: "1200px", // Optional: Maximale Breite
                margin: "0 auto", // Zentrierung
                height: "600px", // Höhe des Rasters

                borderRadius: "10px",
            }}
        >
            {Array.from({ length: 7 * 6 }).map((_, index) => {
                const day = index % 7;
                const shift = Math.floor(index / 7);
                const currentShift = shifts.find((s) => s.day === day && s.shift === shift);

                return (
                    <div
                        key={index}
                        className="relative border border-gray-300"
                        style={{
                            backdropFilter: "blur(10px)",
                            backgroundColor: "rgba(255, 255, 255, 0.2)",
                            borderRadius: "10px",
                            overflow: "hidden",
                        }}
                    >
                        <div
                            className="absolute top-0 left-0 h-full"
                            style={{
                                width: calculateFill(currentShift?.filledHours || 0),
                                backgroundColor: currentShift?.filledHours ? "rgba(164, 22, 26, 0.8)" : "transparent",
                                transition: "width 0.3s ease",
                            }}
                        />
                        <span
                            className="absolute bottom-2 left-2 text-xs"
                            style={{
                                color: "#F5F3F4",
                                fontWeight: "bold",
                                textShadow: "1px 1px 2px rgba(0, 0, 0, 0.8)",
                            }}
                        >
              {days[day]}, {shift * 4}:00 - {shift * 4 + 4}:00
            </span>
                    </div>
                );
            })}
        </div>
    );
};

export default PreviousShiftplan;
