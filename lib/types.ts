import type { ReactNode } from "react";

export interface Section {
    id: string;
    icon: string;
    title: string;
    color: string;
    content: string | Record<string, any>;
}

export interface AgentStep {
    icon: ReactNode;
    label: string;
    description: string;
    status: "pending" | "active" | "done";
    detail: string;
}

export interface ExportData {
    goal: string;
    planningAgent: {
        title: string;
        content: string;
    };
    insightAgent: {
        title: string;
        content: string;
    };
    executionAgent: {
        title: string;
        content: string;
    };
    format?: "docx" | "pdf";
}


export interface PlanSection {
    title: string;
    content: string;
}

export interface PlanReport {
    goal: string;
    planningAgent: PlanSection;
    insightAgent: PlanSection;
    executionAgent: PlanSection;
    timestamp: string;
}