export type Severity = "info" | "low" | "medium" | "high" | "critical";
export interface Finding {
    title: string;
    severity: Severity;
    risk: string;
    category: string;
    recommendation: string;
}
//# sourceMappingURL=types.d.ts.map