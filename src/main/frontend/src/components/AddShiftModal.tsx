import React, {useEffect, useState} from "react";
import axios from "axios";

interface AddShiftModalProps {
    onClose: () => void;
    onSave: (shift: any) => void;
    departments: any[];
    shiftPlans: any[];
    weekStartDate: Date; // Füge das neue Prop hinzu
    selectedStatus: string;
}

const AddShiftModal: React.FC<AddShiftModalProps> = ({
                                                         onClose,
                                                         onSave,
                                                         departments,
                                                         shiftPlans,
                                                         weekStartDate,
                                                         selectedStatus,// Erhalte das aktuelle WeekStartDate als Prop
                                                     }) => {
    const [title, setTitle] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [departmentId, setDepartmentId] = useState<number | null>(null);
    const [shiftPlanId, setShiftPlanId] = useState<number | null>(null);
    const [localShiftPlans, setLocalShiftPlans] = useState<any[]>(shiftPlans);
    const [noShiftPlanFound, setNoShiftPlanFound] = useState(false);
    const [statusText,setStatusText] = useState<string>("");


    useEffect(() => {
        if (noShiftPlanFound) {
            console.log("fgerfger",statusText)
            const timer = setTimeout(() => setNoShiftPlanFound(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [noShiftPlanFound]);


    const handleDepartmentChange = async (id: number) => {
        setDepartmentId(id);

        // Filter ShiftPläne für die ausgewählte Abteilung
        const relatedPlans = localShiftPlans.filter((plan: any) => plan.departmentId === id);

        // Wenn kein Plan gefunden wurde, versuche die `ShiftPlanId` zu laden
        if (!relatedPlans.length) {
            try {
                const correctedWeekStartDate = new Date(weekStartDate);
                correctedWeekStartDate.setDate(correctedWeekStartDate.getDate() + 1);

                const formattedWeekStartDate = correctedWeekStartDate.toISOString().split("T")[0];
                console.log("Fetching ShiftPlanId for Department:", id, "Week:", formattedWeekStartDate);

                try {
                    const response = await axios.get(`/api/department/shiftPlan/${id}/${formattedWeekStartDate}`);
                    const validPlans = response.data.filter((plan: any) =>
                        Array.isArray(plan.status) && plan.status.includes(selectedStatus)
                    );

                    if (validPlans.length > 0) {
                        const newShiftPlanId = validPlans[0].id; // Nehme den ersten Plan mit dem gewünschten Status
                        console.log("Received ShiftPlanId with status:", selectedStatus, newShiftPlanId);

                        // Falls die ID noch nicht in localShiftPlans existiert, füge sie hinzu
                        if (!localShiftPlans.find((plan: any) => plan.id === newShiftPlanId)) {
                            const newShiftPlan = {
                                id: newShiftPlanId,
                                departmentId: id,
                                weekStartDate: formattedWeekStartDate,
                                status: selectedStatus,
                            };

                            setLocalShiftPlans((prev) => [...prev, newShiftPlan]); // Füge den neuen Plan hinzu
                            setShiftPlanId(newShiftPlanId); // Setze die Plan-ID
                        }
                    } else {
                        console.warn("No shift plan with the selected status found.");
                        setShiftPlanId(null);
                        setStatusText("No Shiftplan with this Status found")

                        setNoShiftPlanFound(true);


                    }
                } catch (error) {
                    if (axios.isAxiosError(error)) {
                        // Prüfen, ob es ein 404-Fehler ist
                        if (error.response?.status === 404) {
                            // Dein Popup anzeigen (z.B. setNoShiftPlanFound(true);)
                            setStatusText("Shiftplan hasnt been created yet")
                            setNoShiftPlanFound(true);
                        } else {
                            console.error("Anderer Fehler:", error.response?.status, error);
                        }
                    } else {
                        console.error("Unbekannter Fehler:", error);
                    }
                }


                // Filter die zurückgegebenen ShiftPläne nach dem ausgewählten Status

            } catch (error) {
                console.error("Fehler beim Abrufen der ShiftPlanId:", error);
            }
        } else {
            setShiftPlanId(relatedPlans[0]?.id || null); // Setze den ersten passenden Plan
        }
    };

    const handleSave = () => {
        if (!title || !startDate || !endDate || !shiftPlanId) {
            setStatusText("Please fill out all fields")

            setNoShiftPlanFound(true);

            return;
        }

        const newShift = {
            title,
            startDate,
            endDate,
            departmentId,
            shiftPlanId,
        };

        onSave(newShift); // Sende die neue Schicht an die Hauptkomponente
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg p-6 w-96 shadow-lg text-customBlack-light">
                <h2 className="text-lg font-bold mb-4">Neue Schicht Hinzufügen</h2>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Titel</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Startzeit</label>
                    <input
                        type="datetime-local"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Endzeit</label>
                    <input
                        type="datetime-local"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Abteilung</label>
                    <select
                        value={departmentId || ""}
                        onChange={(e) => handleDepartmentChange(Number(e.target.value))}
                        className="w-full px-3 py-2 border rounded"
                    >
                        <option value="" disabled>
                            Abteilung wählen
                        </option>
                        {departments.map((dep) => (
                            <option key={dep.id} value={dep.id}>
                                {dep.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-4">
                    <label className="block font-bold mb-1">Schichtplan</label>
                    <select
                        value={shiftPlanId || ""}
                        onChange={(e) => setShiftPlanId(Number(e.target.value))}
                        className="w-full px-3 py-2 border rounded"
                    >
                        <option value="" disabled>
                            Schichtplan wählen
                        </option>
                        {localShiftPlans
                            .filter((plan: any) => plan.departmentId === departmentId)
                            .map((plan: any) => (
                                <option key={plan.id} value={plan.id}>
                                    {`Plan ID: ${plan.id} - Startwoche: ${plan.weekStartDate}`}
                                </option>
                            ))}
                    </select>
                </div>

                <div className="flex justify-between">
                    <button
                        onClick={onClose}
                        className="bg-gray-500 text-white px-4 py-2 rounded-lg"
                    >
                        Abbrechen
                    </button>
                    <button
                        onClick={handleSave}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                        Speichern
                    </button>
                </div>
            </div>
            {noShiftPlanFound && (
                <div
                    className="
      fixed
      top-4
      right-4
      w-80
      h-24
      flex
      items-center
      justify-center
      rounded-lg
      shadow-md
      border-l-4
      border-red-500
      bg-red-500/20   /* halbtransparente grüne Tönung */
      backdrop-blur-xl   /* Glass-Effekt */
      text-white

      px-4
      py-3
     animate-slideInRight /* Animiert reinfahren */
    "
                >
                    <p className="text-center ">
                        {statusText}
                    </p>
                </div>
            )}
</div>
)
    ;
};

export default AddShiftModal;
