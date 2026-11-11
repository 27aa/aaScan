/*
   Nom : Ahmed
   Prénom : Adil
   Projet : aaScan
   Fichier : headers.ts
   Rôle : couche 1, analyse des en-têtes de sécurité HTTP
*/
export async function requestUrl(url: string): Promise<Response|undefined> {
    try {
        const res = await fetch(url);
        return res;
    } catch (error) {
        console.log(`Error : ${error}`)
        return;
    }
}