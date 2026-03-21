import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export async function formatContent(content: any): Promise<string> {
    if (typeof content === "string") return content;
    
    let formatted = "";
    const processValue = (val: any, indent = "") => {
        if (Array.isArray(val)) {
            val.forEach(item => {
                if (typeof item === "object" && item !== null) {
                    let inner = "";
                    Object.entries(item).forEach(([k, v]) => {
                        inner += `${k}: ${typeof v === 'object' ? JSON.stringify(v) : v}  `;
                    });
                    formatted += `${indent}• ${inner.trim()}\n`;
                } else {
                    formatted += `${indent}• ${item}\n`;
                }
            });
        } else if (typeof val === "object" && val !== null) {
            Object.entries(val).forEach(([k, v]) => {
                if (typeof v === "object") {
                    formatted += `${indent}${k}:\n`;
                    processValue(v, indent + "  ");
                } else {
                    formatted += `${indent}${k}: ${v}\n`;
                }
            });
        } else {
            formatted += `${indent}${val}\n`;
        }
    };
    processValue(content);
    return formatted;
}