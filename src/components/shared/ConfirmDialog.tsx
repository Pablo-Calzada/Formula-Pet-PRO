import React, { useState, ReactNode } from "react";

interface ConfirmDialogProps {
  trigger: ReactNode;           // Elemento que abre el diálogo
  title: string;                // Título del diálogo
  description: string;          // Descripción del diálogo
  onConfirm: () => void;        // Acción a ejecutar al confirmar
}

export default function ConfirmDialog({
  trigger,
  title,
  description,
  onConfirm,
}: ConfirmDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Trigger */}
      <span onClick={() => setIsOpen(true)}>{trigger}</span>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-neutral-400 text-sm mb-8">{description}</p>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2.5 text-sm font-bold text-white hover:bg-neutral-800 rounded-xl transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Cancelar
              </button>
              <button
                className="px-4 py-2.5 text-sm font-extrabold text-black bg-[#FFFF00] hover:bg-[#e6e600] rounded-xl transition-colors"
                onClick={() => {
                  onConfirm();
                  setIsOpen(false);
                }}
              >
                Sí, confirmar.
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}