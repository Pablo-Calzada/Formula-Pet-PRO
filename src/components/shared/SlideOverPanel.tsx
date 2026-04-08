import React from "react";

interface SlideOverPanelProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children?: React.ReactNode;
}

export default function SlideOverPanel({
  open,
  title,
  onClose,
  children,
}: SlideOverPanelProps) {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-40 z-40"
        onClick={onClose} // cerrar al hacer click fuera
      ></div>

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white shadow-xl p-6 flex flex-col z-50
                      transform transition-transform duration-300 ease-in-out">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            ✖
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">{children}</div>

        {/* Footer */}
        <div className="mt-4">
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
            Guardar
          </button>
        </div>
      </div>
    </>
  );
}