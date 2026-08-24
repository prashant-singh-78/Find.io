import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif_1',
    title: 'New Internship Match!',
    message: 'Stripe India posted Software Development Engineer Intern (₹85k/mo).',
    category: 'internship',
    time: '10 mins ago',
    unread: true,
  },
  {
    id: 'notif_2',
    title: 'Coding Streak Maintained! 🔥',
    message: 'You have solved coding problems 14 days in a row! Keep it up.',
    category: 'coding',
    time: '2 hours ago',
    unread: true,
  },
  {
    id: 'notif_3',
    title: 'GATE Practice Reminder',
    message: 'Daily GATE CS Question of the Day is ready in Operating Systems.',
    category: 'gate',
    time: '5 hours ago',
    unread: false,
  },
  {
    id: 'notif_4',
    title: 'Course Certificate Ready 🎓',
    message: 'Your certificate for Full-Stack Web Development is ready to download.',
    category: 'course',
    time: '1 day ago',
    unread: false,
  },
];

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('sf_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem('sf_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const addToast = (title, message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAllAsRead,
        clearAll,
        toasts,
        addToast,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
