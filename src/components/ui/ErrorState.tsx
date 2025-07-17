import React from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';

interface ErrorStateProps {
  message?: string;
  error?: Error | null;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = "Something went wrong.",
  error,
  onRetry,
  className = ""
}) => {
  const displayMessage = error?.message || message;

  return (
    <div className={`flex flex-col items-center justify-center py-8 ${className}`}>
      <FaExclamationTriangle className="text-neonPink text-4xl mb-4" />
      <p className="text-mutedPurple text-center mb-4">{displayMessage}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-electricCyan text-darkBg font-bold rounded-button hover:bg-neonPink transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState; 