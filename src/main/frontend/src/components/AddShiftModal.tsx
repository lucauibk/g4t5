import React, { useState } from "react";

interface AddShiftModalProps {
    onClose: () => void;
    onSave: (shift: any) => void;
    departments: any[];
}

const AddShiftModal: React.FC<AddShiftModalProps> = ({ onClose, onSave, departments }) => {
    const [title, setTitle] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [departmentId, setDepartmentId] = useState<number | null>(null);

    const handleSave = () => {
        if (!title || !startDate || !endDate || !departmentId) {
            alert("Bitte alle Felder ausfüllen");
            return;
        }

        const newShift = {
            title,
            startDate,
            endDate,
            departmentId,
        };

        onSave(newShift); // Sende die neue Schicht an die übergegebene Funktion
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
                        onChange={(e) => setDepartmentId(Number(e.target.value))}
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
        </div>
    );
};

export default AddShiftModal;
