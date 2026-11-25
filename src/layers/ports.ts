/*
   Rôle : couche 3, scan de ports via nmap et parsing de sa sortie
*/
import { execFile } from "child_process";
import { promisify } from "util";
import { XMLParser } from "fast-xml-parser";
import type { Finding, Service } from "../types.js";

//func that execute the command with options tab (command, optionsTabs)
async function runShell(
    command: string,
    options: string[],
): Promise<string | boolean> {
    const execFileP = promisify(execFile);

    try {
        const { stdout } = await execFileP(command, options);
        return stdout;
    } catch (error) {
        console.log(`Erreur : ${error}`);
        return false;
    }
}

export async function portsVerify(target: string): Promise<{ findings: Finding[], services: Service[] }> {
    const findings: Finding[] = [];
    const services: Service[] = [];

    target = new URL(target).hostname;
    try {
        const xmlData: string | boolean = await runShell("nmap", [
            "-sV",
            "-oX",
            "-",
            // "-p",
            // "22,80",
            target,
        ]);

        const parser = new XMLParser({ ignoreAttributes: false });

        if (typeof xmlData === "string") {
            try {
                const result = parser.parse(xmlData);
                const ports = Array.isArray(result.nmaprun.host.ports.port)
                    ? result.nmaprun.host.ports.port
                    : [result.nmaprun.host.ports.port];
                // console.log(
                //     `Scan de ${result.nmaprun.host.hostnames.hostname[0]["@_name"]}, (IPV4 : ${result.nmaprun.host.address["@_addr"]})`,
                // );

                ports.forEach((p: any) => {
                    // console.log(
                    //     `port : ${p.service["@_name"]} (${p["@_protocol"]}, ${p["@_portid"]}), state : ${p.state["@_state"]}`,
                    // );
                    if (p.state["@_state"] === "open") {
                        // console.log(
                        //     `service : ${p.service["@_product"]}, version : ${p.service["@_version"]} `,
                        // );
                        findings.push({
                            title: `Port ${p["@_portid"]} (${p.service["@_name"]}) open`,
                            severity: `info`,
                            risk: `Exposed service, increases attack surface and can be targeted (exploitation, brute-force)`,
                            category: `Open Ports`,
                            recommendation: `Close the port if unused, restrict access by firewall, keep the service up to date`,
                        });
                        services.push({
                        port: p["@_portid"],
                        name: p.service["@_name"],
                        product: p.service["@_product"],
                        version: p.service["@_version"],
                        })
                    }
                });
            } catch (error) {
                console.log(`Error : ${error}`);
            }
        }
    } catch (error) {
        console.log(`Error: ${error}`);
    }
    return { findings: findings, services: services }
}
