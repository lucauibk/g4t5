import React, { createContext, useContext, useState, ReactNode } from "react";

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

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({
                                                                            children,
                                                                        }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    // Helper zum Erstellen einer eindeutigen ID (könnte z.B. uuid verwenden)
    const generateId = () => Math.random().toString(36).substring(2, 9);

    const showNotification = (message: string, type: NotificationType = "info") => {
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
    };

    const removeNotification = (id: string) => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
    };

    return (
        <NotificationContext.Provider
            value={{ notifications, showNotification, removeNotification }}
        >
            {children}
        </NotificationContext.Provider>
    );
};
