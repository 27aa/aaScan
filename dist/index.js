/*
   Nom : Ahmed
   Prénom : Adil
   Projet : aaScan
   Fichier : index.ts
   Rôle : point d'entrée CLI, lit l'URL cible et orchestre les couches de scan
*/
import { requestUrl } from "./utils/http.js";
import { headersVerify } from "./layers/headers.js";
const res = await requestUrl("https://google.com");
if (res?.ok) {
    const findings = headersVerify(res);
    findings.forEach(f => {
        console.log(f);
    });
}
//# sourceMappingURL=index.js.map