"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
   Nom : Ahmed
   Prénom : Adil
   Projet : aaScan
   Fichier : headers.ts
   Rôle : couche 1, analyse des en-têtes de sécurité HTTP
*/
async function requestUrl(url) {
    try {
        const res = await fetch(url);
        return res;
    }
    catch (error) {
        console.log(`Error : ${error}`);
        return;
    }
}
requestUrl("https://google.com").then(r => {
    console.log(r?.headers.get("server"));
});
//# sourceMappingURL=headers.js.map