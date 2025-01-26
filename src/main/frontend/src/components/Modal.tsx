import React from "react";

interface ShiftModalProps {
    shift: any;
    onClose: () => void;
    onRemoveUser: (userId: number, shiftId: number, date: string) => Promise<void>;
    onRemoveShift: (shiftPlanId: number, shiftId: number) => Promise<void>;
}

/**
 * Modal component
 *
 * This component renders a modal displaying the details of a shift. It allows the user to remove employees from the shift
 * and delete the shift.
 *
 */
const Modal: React.FC<ShiftModalProps> = ({
    shift,
    onClose,
    onRemoveUser,
    onRemoveShift,
}) => {
    if (!shift) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg p-6 w-96 shadow-lg text-customBlack-light">
                <h2 className="text-lg font-bold mb-4">Schichtdetails</h2>
                <p>
                    <strong>Title:</strong> {shift.title}
                </p>
                <p>
                    <strong>Start:</strong>{" "}
                    {new Date(shift.startDate).toLocaleString()}
                </p>
                <p>
                    <strong>Ende:</strong> {new Date(shift.endDate).toLocaleString()}
                </p>

                <p className="font-semibold mt-4">Mitarbeiter:</p>
                <ul className=" ml-4 text-customBlack-light ">
                    {shift.users?.length > 0 ? (
                        shift.users.map((user: any) => (
                            <li key={user.id} className="flex justify-between items-center text-customBlack-light">
                                <span className="text-customBlack-dark">
                                    {user.firstName} {user.lastName}
                                </span>
                                <button
                                    onClick={() =>
                                        onRemoveUser(user.id, shift.id, shift.startDate.split("T")[0])
                                    }
                                    className="bg-red-500 text-white px-2 py-1 rounded-md text-sm"
                                >
                                    Entfernen
                                </button>
                            </li>
                        ))
                    ) : (
                        <li className="text-customBlack-dark">Keine Mitarbeiter zugewiesen</li>
                    )}
                </ul>

                <button
                    onClick={() => onRemoveShift(shift.shiftPlanId, shift.id)}
                    className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg w-full"
                >
                    Schicht Löschen
                </button>
                <button
                    onClick={onClose}
                    className="mt-4 bg-gray-500 text-white px-4 py-2 rounded-lg w-full"
                >
                    Schließen
                </button>
            </div>
        </div>
    );
};

export default Modal;