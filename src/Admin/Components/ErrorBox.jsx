import React from "react";
import { AlertTriangle } from "lucide-react";

function ErrorBox({ message, onRetry }) {
  if (!message) return null;

  return (
    <div className="flex items-start gap-4 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg shadow-sm">
      <AlertTriangle className="mt-1" />

      <div className="flex-1">
        <h3 className="font-semibold">Something went wrong</h3>
        <p className="text-sm mt-1">{message}</p>

        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-3 text-sm font-medium text-red-600 hover:underline"
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorBox;
