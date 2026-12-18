/*
   Nom : Ahmed
   Prénom : Adil
   Projet : aaScan
   Fichier : types.ts
   Rôle : types partagés par toutes les couches (Finding, Severity...)
*/
export type Severity = "info"|"low"|"medium"|"high"|"critical";

export interface Finding {
    title: string;
    severity: Severity;
    risk: string;
    category: string;
    recommendation: string;
}

export interface Service {
    port: string;
    name: string;
    product?: string;
    version?: string;
}

export interface ScanResult {
    target: string;
    targetIPV4?: string;
    headers: Finding[];
    content: Finding[];
    ports: Finding[];
    cve: Finding[];
}
