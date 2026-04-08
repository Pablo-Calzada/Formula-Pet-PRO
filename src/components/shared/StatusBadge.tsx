import React, { ReactNode } from "react";

type StatusBadgeProps = {
  status: "operativa" | "no operativa" | "en mantenimiento";
  children: ReactNode;
  className?: string; // permite añadir clases adicionales para responsividad
};

export default function StatusBadge({ status, children, className = "" }: StatusBadgeProps) {
  let colorClass = "";

  switch (status) {
    case "operativa":
      colorClass = "bg-green-100 text-green-800";
      break;
    case "no operativa":
      colorClass = "bg-red-100 text-red-800";
      break;
    case "en mantenimiento":
      colorClass = "bg-yellow-100 text-yellow-800";
      break;
    default:
      colorClass = "bg-gray-100 text-gray-800";
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-semibold ${colorClass} ${className}`}
    >
      {children}
    </span>
  );
}