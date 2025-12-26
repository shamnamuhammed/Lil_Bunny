import React from "react";

const ConfirmModal = ({
  show,
  onClose,
  onConfirm,
  title,
  message,
  confirmText="Confirm",
  type="alert"
}) => {
  if (!show) return null;
  const typeColor =
    type === "warning"
      ? "from-red-600 to-red-700"
      : type === "success"
      ? "from-green-600 to-green-700"
      : "from-blue-600 to-blue-700";


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-lg font-bold mb-2">{title}</h2>
        <p className="mb-4">{message}</p>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button
            onClick={()=>{
                onConfirm?.()
                onClose()
            }}
            className={`px-4 py-2 text-white rounded ${
              type === "delete" ? "bg-red-600" : "bg-green-600"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
