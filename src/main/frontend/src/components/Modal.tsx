const Modal: React.FC<{ shift: any; onClose: () => void }> = ({ shift, onClose }) => {
    if (!shift) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg p-6 w-96 shadow-lg text-customBlack-light">
                <h2 className="text-lg font-bold mb-4">Schichtdetails</h2>
                <p><strong>Title:</strong> {shift.title || "Shift"}</p>
                <p><strong>Start:</strong> {new Date(shift.startDate).toLocaleString()}</p>
                <p><strong>Ende:</strong> {new Date(shift.endDate).toLocaleString()}</p>
                <p><strong>Mitarbeiter:</strong></p>
                <ul className="list-disc ml-4">
                    {shift.users?.length > 0 ? (
                        shift.users.map((user: any) => (
                            <li key={user.id}>
                                {user.firstName} {user.lastName}
                            </li>
                        ))
                    ) : (
                        <li>Keine Mitarbeiter zugewiesen</li>
                    )}
                </ul>
                <button
                    onClick={onClose}
                    className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                    Schließen
                </button>
            </div>
        </div>
    );
};
export default Modal;
