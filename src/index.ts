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
import { runShell } from "./layers/ports.js";

const res = await requestUrl("https://google.com");

// if (res?.ok) {
//   const headerFindings = headersVerify(res);
//   const contentFindings = await contentVerify(res);
//
//   console.log("=== Headers findings : ===");
//   headerFindings.forEach((hf) => {
//     console.log(hf);
//   });
//
//   console.log("=== Content findings : ===");
//   contentFindings.forEach((cf) => {
//     console.log(cf);
//   });
// }

import { XMLParser } from "fast-xml-parser";
const xmlData: string | boolean = await runShell("nmap", [
    "-sV",
    "-oX",
    "-",
    "-p",
    "22,80,443",
    "scaneme.nmap.org",
]);
// const xmlData: string|boolean = await runShell("nmap", ["-sV", "-oX", "-", "google.com"]);
const parser = new XMLParser({ ignoreAttributes: false });

if (typeof xmlData === "string") {
    try {
        const result = parser.parse(xmlData);
        const ports = result.nmaprun.host.ports.port;
        console.log(
            `Scan de ${result.nmaprun.host.hostnames.hostname[0]["@_name"]}, (IPV4 : ${result.nmaprun.host.address["@_addr"]})`,
        );

        ports.forEach((p: any) => {
            console.log(
                `port : ${p.service["@_name"]} (${p["@_protocol"]}, ${p["@_portid"]}), state : ${p.state["@_state"]}`,
            );
            if (p.state["@_state"]) {
                console.log(`service : ${p.service["@_product"]}, version : ${p.service["@_version"]} `);
            }
        });

        // console.log(ports);
        // .forEach()
    } catch (error) {
        console.log(`Error : ${error}`);
    }
}
