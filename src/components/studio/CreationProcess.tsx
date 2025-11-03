import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export interface CreationStep {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number }>;
  status: "completed" | "in-progress" | "pending";
}

interface CreationProcessProps {
  steps: CreationStep[];
  showTitle?: boolean;
}

export default function CreationProcess({ steps, showTitle = true }: CreationProcessProps) {
  const getStatusBg = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-electricCyan/10";
      case "in-progress":
        return "bg-neonPink/10";
      default:
        return "bg-mutedPurple/10";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {showTitle && <h2 className="text-2xl font-header font-bold text-warmGray mb-6">Our Creation Process</h2>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step: CreationStep) => (
          <div
            key={step.id}
            className={`bg-cardBg rounded-card p-4 border border-mutedPurple ${getStatusBg(step.status)}`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-full ${getStatusBg(step.status)}`}>
                <step.icon size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-header font-bold text-warmGray">{step.title}</h3>
                <p className="text-sm text-mutedPurple">{step.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <FaCheckCircle size={16} />
              <span className="text-xs text-mutedPurple capitalize">{step.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 