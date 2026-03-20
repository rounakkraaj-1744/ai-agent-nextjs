import type { ReactNode } from "react";

export interface Section {
    id: string;
    icon: string;
    title: string;
    color: string;
    content: string;
}

export interface AgentStep {
    icon: ReactNode;
    label: string;
    description: string;
    status: "pending" | "active" | "done";
    detail: string;
}