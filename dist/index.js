/*
   Nom : Ahmed
   Prénom : Adil
   Projet : aaScan
   Fichier : index.ts
   Rôle : point d'entrée CLI, lit l'URL cible et orchestre les couches de scan
*/
import { requestUrl } from "./layers/headers.js";
requestUrl("https://google.com").then(r => {
    console.log(r?.headers.get("content-type"));
});
//# sourceMappingURL=index.js.map