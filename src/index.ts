/*
   Nom : Ahmed
   Prénom : Adil
   Projet : aaScan
   Fichier : index.ts
   Rôle : point d'entrée CLI, lit l'URL cible et orchestre les couches de scan
*/
import { requestUrl } from "./utils/http.js";
import { headersVerify } from "./layers/headers.js";
import { contentVerify } from "./layers/content.js";
import { portsVerify } from "./layers/ports.js";
import { cveVerify } from "./layers/cve.js";

const target:string = "http://scanme.nmap.org";
const res = await requestUrl(target);

if (res?.ok) {
    const headerFindings = headersVerify(res);
    const contentFindings = await contentVerify(res);


    console.log("=== Headers findings : ===");
    headerFindings.forEach((hf) => {
        console.log(hf);
    });

    if (contentFindings.length > 0) {
        console.log("=== Content findings : ===");
        contentFindings.forEach((cf) => {
            console.log(cf);
        });
    }
}

const portsFindings = await portsVerify(target);
if (portsFindings.findings.length > 0) {
    console.log("=== Ports findings : ===");
    portsFindings.findings.forEach((pf: any) => {
        console.log(pf);
    });

    console.log("=== Services : ===");
    portsFindings.services.forEach((sf: any) => {
        console.log(sf);
    });
}

const cveFindings = await cveVerify(portsFindings.services)
if (cveFindings.length > 0) {
    console.log("=== CVE findings : ===");
    cveFindings.forEach(cf => {
        console.log(cf);
    })
}
