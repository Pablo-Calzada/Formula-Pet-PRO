import React, { ReactNode } from "react";

export type StatCardProps = {
  title: string;
  children?: ReactNode;
};

export default function StatCard({ title, children }: StatCardProps) {
  return (
    <div className="bg-white shadow-sm rounded-md p-4 h-full flex flex-col">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <div className="flex-1">{children}</div>
    </div>
  );
}