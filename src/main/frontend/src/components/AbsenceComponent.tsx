import React from "react";
import { motion } from "framer-motion";
import { Trash, Clock, RefreshCw, User } from "lucide-react"; // Importing some relevant icons
import useAbsences from "../CustomHooks/useAbsence";
import { useUser } from "../Contexts/AuthenticatedUserContext";
import { UserxRole } from "../DTO/Userx";
import { AbsenceDTO } from "../DTO/Absence";

const AbsenceComponent: React.FC = () => {
    const { currentUser } = useUser();
    const isAdmin = currentUser?.roles.includes(UserxRole.ADMIN);
    const currentUserId = currentUser?.id;

    const {
        absences,
        newAbsence,
        error,
        handleChange,
        handleSubmit,
        handleDelete,
    } = useAbsences(isAdmin as boolean, currentUserId);

    const formatDateForInput = (date: string): string => {
        try {
            return new Date(date).toISOString().slice(0, 16);
        } catch {
            return "";
        }
    };

    return (
        <div className="min-h-screen bg-[#0B090A] text-[#F5F3F4] flex flex-col items-center p-8">
            <motion.h1
                className="text-3xl font-bold mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                {isAdmin ? "Absence Management" : "Deine Abwesenheiten"}
            </motion.h1>

            {error && (
                <motion.div
                    className="bg-[#BA181B] text-white py-2 px-4 rounded mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {error}
                </motion.div>
            )}

            {!isAdmin && (
                <motion.form
                    className="bg-[#0B090A] p-6 rounded-lg shadow-lg mb-8 w-full max-w-md"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="mb-4">
                        <label className="block mb-2 font-semibold">Start Date:</label>
                        <input
                            type="datetime-local"
                            className="w-full p-2 rounded bg-[#660708] text-[#F5F3F4] focus:outline-none focus:ring-2 focus:ring-[#BA181B]"
                            value={formatDateForInput(newAbsence.startDateTime)}
                            onChange={(e) => handleChange("startDateTime", e.target.value)}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block mb-2 font-semibold">End Date:</label>
                        <input
                            type="datetime-local"
                            className="w-full p-2 rounded bg-[#660708] text-[#F5F3F4] focus:outline-none focus:ring-2 focus:ring-[#BA181B]"
                            value={formatDateForInput(newAbsence.endDateTime)}
                            onChange={(e) => handleChange("endDateTime", e.target.value)}
                        />
                    </div>

                    <div className="flex items-center mb-4">
                        <label className="mr-2 font-semibold">Recurring:</label>
                        <input
                            type="checkbox"
                            className="w-5 h-5"
                            checked={newAbsence.recurring}
                            onChange={(e) => handleChange("recurring", e.target.checked)}
                        />
                    </div>

                    <motion.button
                        className="w-full bg-[#BA181B] py-2 px-4 rounded text-white font-bold hover:bg-[#E5383B] transition-colors"
                        type="button"
                        onClick={handleSubmit}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Abwesenheit eintragen
                    </motion.button>
                </motion.form>
            )}

            <motion.div
                className="w-full max-w-4xl bg-[#0B090A] p-6 rounded-lg shadow-lg"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-xl font-bold mb-4">{isAdmin ? "Alle Abwesenheiten" : "Deine Abwesenheiten"}</h2>
                <ul className="space-y-4">
                    {absences.length > 0 ? (
                        absences.map((absence: AbsenceDTO) => (
                            <motion.li
                                key={absence.id}
                                className="flex items-center justify-between bg-[#161A1D] p-4 rounded-lg shadow-md hover:bg-[#660708] transition-colors"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3, delay: absences.indexOf(absence) * 0.1 }}
                            >
                                <div>
                                    <p className="font-semibold">
                                        {absence.startDateTime} - {absence.endDateTime}
                                    </p>
                                    <p className="text-sm">
                                        {absence.recurring ? "Wiederkehrend" : "Einmalig"}
                                        {isAdmin && absence.userId && (
                                            <span className="ml-2">(Mitarbeiter ID: {absence.userId})</span>
                                        )}
                                    </p>
                                </div>
                                <button
                                    className="flex items-center text-white bg-[#BA181B] py-2 px-4 rounded hover:bg-[#E5383B] transition-colors"
                                    onClick={() => handleDelete(absence.id as number)}
                                >
                                    <Trash size={16} className="mr-2" /> Delete
                                </button>
                            </motion.li>
                        ))
                    ) : (
                        <p className="text-center">Keine Abwesenheiten gefunden.</p>
                    )}
                </ul>
            </motion.div>
        </div>
    );
};

export default AbsenceComponent;
