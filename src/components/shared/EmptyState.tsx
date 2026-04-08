import React from "react";

type EmptyStateProps = {
  title?: string;
  description?: string;
  onCreateNew?: () => void;
};

const EmptyState: React.FC<EmptyStateProps> = ({
  title = "No hay datos",
  description = "Empieza creando un nuevo elemento",
  onCreateNew,
}) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="text-5xl mb-4">📭</div>
    <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
    <p className="text-gray-500 mb-4">{description}</p>
    {onCreateNew && (
      <button
        onClick={onCreateNew}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Crear nuevo
      </button>
    )}
  </div>a
);

export default EmptyState;