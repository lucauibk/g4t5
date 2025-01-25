import React from "react";
import { useNotification } from "../Contexts/NotificationContext";

/**
 * NotificationContainer component
 *
 * This component renders a container for displaying notifications. It uses the NotificationContext
 * to retrieve the list of notifications and provides a button to remove each notification.
 *
 */
const NotificationContainer: React.FC = () => {
    const { notifications, removeNotification } = useNotification();

    return (
        <div className="fixed top-4 right-4 flex flex-col space-y-3 z-50">
            {notifications.map((notification) => (
                <div
                    key={notification.id}
                    className={`
            w-80 p-4 rounded-md shadow-md z-50
            flex items-center justify-between
            animate-slideInRight
            transition-all
            ${getColorClasses(notification.type)}
          `}
                >
                    <span className="mr-4">{notification.message}</span>
                    {/* Close-Button */}
                    <button
                        className="text-xl leading-none px-2"
                        onClick={() => removeNotification(notification.id)}
                    >
                        &times;
                    </button>
                </div>
            ))}
        </div>
    );
};

/**
 * Helper function to get color classes based on notification type
 *
 */
function getColorClasses(type: string) {
    switch (type) {
        case "success":
            return `
        border-l-4 border-green-500
        bg-green-500/20
        text-green-100
        backdrop-blur-md
      `;
        case "error":
            return `
        border-l-4 border-red-500
        bg-red-500/20
        text-red-100
        backdrop-blur-md
      `;
        case "warning":
            return `
        border-l-4 border-yellow-500
        bg-yellow-500/20
        text-yellow-100
        backdrop-blur-md
      `;
        default:
            return `
        border-l-4 border-blue-500
        bg-blue-500/20
        text-blue-100
        backdrop-blur-md
      `;
    }
}

export default NotificationContainer;