/*
   Rôle : couche 4, corrélation des services/versions avec la base CVE
*/
import { type Finding, type Service } from "../types.js";

export async function cveVerify(services: Service[]): Promise<Finding[]> {
    const findings: Finding[] = [];

    for (const s of services) {
        if (s.product === undefined || s.version === undefined) {
            continue;
        }
        const url =
            "https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=" +
            encodeURIComponent(s.product + " " + s.version.split(" ")[0]);
        try {
            const res = await fetch(url);
            if (!res?.ok) {
                continue;
            }
            try {
                const data: any = await res.json();
                console.log(
                    `${s.product} ${s.version} -> ${data.vulnerabilities.length} CVE`,
                );
            } catch (error) {
                console.log(`Error : ${error}`);
            }
        } catch (error) {
            console.log(`Error : ${error}`);
        }
    }

    return findings;
}
