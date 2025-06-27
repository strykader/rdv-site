import React from 'react';

type AlertType = 'success' | 'error';

interface AlertProps {
  type: AlertType;
  message: string;
}

export const Alert: React.FC<AlertProps> = ({ type, message }) => (
  <div
    role="alert"
    className={`p-3 rounded mb-2 text-sm ${type === 'success'
        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      }`}
  >
    {message}
  </div>
); 