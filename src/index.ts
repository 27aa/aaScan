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

const res = await requestUrl("https://google.com");

if (res?.ok) {
  const headerFindings = headersVerify(res);
  const contentFindings = await contentVerify(res);

  console.log("=== Headers findings : ===");
  headerFindings.forEach((hf) => {
    console.log(hf);
  });

  console.log("=== Content findings : ===");
  contentFindings.forEach((cf) => {
    console.log(cf);
  });
}
