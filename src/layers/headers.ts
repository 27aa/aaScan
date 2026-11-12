/*
   Nom : Ahmed
   Prénom : Adil
   Projet : aaScan
   Fichier : headers.ts
   Rôle : couche 1, analyse des en-têtes de sécurité HTTP
*/
export async function requestUrl(url: string): Promise<Response | undefined> {
    try {
        const res = await fetch(url);
        return res;
    } catch (error) {
        console.log(`Error : ${error}`)
        return;
    }
}

interface SecurityHeader {
    name: string;
    risk: string;
    recommendation: string;
}

const headers: SecurityHeader[] = [
    { name: "content-security-policy", risk: "XSS, Clickjacking", recommendation: "default-src 'self'" },
    { name: "strict-transport-security", risk: "Downgrade attacks, MITM", recommendation: "max-age=63072000; includeSubDomains; preload" },
    { name: "x-frame-options", risk: "Clickjacking", recommendation: "DENY" },
    { name: "x-content-type-options", risk: "XSS, MIME confusion", recommendation: "nosniff" },
    { name: "referrer-policy", risk: "Leaks sensitive urls/data to third party sites", recommendation: "strict-origin-when-cross-origin" },
    { name: "permissions-policy", risk: "Unauthorized access to sensitive devices/features (cam, mic, location)", recommendation: "geolocation=(), microphone=(), camera=()" },
];