import React from 'react';
import { WarningIcon } from './icons';

interface ErrorDisplayProps {
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="mt-4 p-4 bg-red-900/50 text-red-300 border border-red-700 rounded-lg flex items-center gap-3">
      <WarningIcon className="w-6 h-6 flex-shrink-0 text-red-400" />
      <div>
        <h4 className="font-bold">An Error Occurred</h4>
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
};

export default ErrorDisplay;
