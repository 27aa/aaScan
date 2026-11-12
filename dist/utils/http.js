/*
   Nom : Ahmed
   Prénom : Adil
   Projet : aaScan
   Fichier : http.ts
   Rôle : helper client HTTP, envoie les requêtes vers la cible
*/
export async function requestUrl(url) {
    try {
        const res = await fetch(url);
        return res;
    }
    catch (error) {
        console.log(`Error : ${error}`);
        return;
    }
}
//# sourceMappingURL=http.js.map