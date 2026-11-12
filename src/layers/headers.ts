/*
   Nom : Ahmed
   Prénom : Adil
   Projet : aaScan
   Fichier : headers.ts
   Rôle : couche 1, analyse des en-têtes de sécurité HTTP
*/

import { type Finding, type Severity } from "../types.js";

export function headersVerify(res: Response) : Finding[] {

    const headers: SecurityHeader[] = [
        { name: "content-security-policy", risk: "XSS, Clickjacking", recommendation: "default-src 'self'", severity: "high" },
        { name: "strict-transport-security", risk: "Downgrade attacks, MITM", recommendation: "max-age=63072000; includeSubDomains; preload", severity: "high" },
        { name: "x-frame-options", risk: "Clickjacking", recommendation: "DENY", severity: "medium" },
        { name: "x-content-type-options", risk: "XSS, MIME confusion", recommendation: "nosniff", severity: "medium" },
        { name: "referrer-policy", risk: "Leaks sensitive urls/data to third party sites", recommendation: "strict-origin-when-cross-origin", severity: "medium" },
        { name: "permissions-policy", risk: "Unauthorized access to sensitive devices/features (cam, mic, location)", recommendation: "geolocation=(), microphone=(), camera=()", severity: "medium" },
    ];

    const findings: Finding[] = [];

    if (res.ok) {
        headers.forEach(h => {
            if (res.headers.get(h.name) === null) {
                const f: Finding = { title: h.name, severity: h.severity, risk: h.risk, category: "Security Headers", recommendation: h.recommendation }
                findings.push(f);
            }
        });
    }
    return findings;
}

interface SecurityHeader {
    name: string;
    risk: string;
    recommendation: string;
    severity: Severity;
}