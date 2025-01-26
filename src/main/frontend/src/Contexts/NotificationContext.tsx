import React, { createContext, useContext, useState, ReactNode, useMemo, useCallback } from "react";
// Optional: Falls du eine UUID-Bibliothek verwendest
import { v4 as uuidv4 } from 'uuid';

type NotificationType = "success" | "error" | "warning" | "info";

interface Notification {
    id: string;
    type: NotificationType;
    message: string;
}

interface NotificationContextProps {
    notifications: Notification[];
    showNotification: (message: string, type?: NotificationType) => void;
    removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(
    undefined
);

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error("useNotification must be used within a NotificationProvider");
    }
    return context;
};

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    // Generiere eine eindeutige ID (hier mit uuid)
    const generateId = useCallback(() => {
        return uuidv4();
    }, []);

    const showNotification = useCallback((message: string, type: NotificationType = "info") => {
        const newNotification: Notification = {
            id: generateId(),
            type,
            message,
        };
        setNotifications((prev) => [...prev, newNotification]);

        // Optional: Automatisch nach X Sekunden entfernen
        setTimeout(() => {
            removeNotification(newNotification.id);
        }, 5000);
    }, [generateId]);

    const removeNotification = useCallback((id: string) => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, []);

    // Memoisiere das value-Objekt
    const value = useMemo(() => ({
        notifications,
        showNotification,
        removeNotification
    }), [notifications, showNotification, removeNotification]);

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
};
