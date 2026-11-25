/*
   Rôle : couche 4, corrélation des services/versions avec la base CVE
*/
import { type Finding, type Service, type Severity } from "../types.js";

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
                if (data.vulnerabilities.length > 0) {
                    for (const v of data.vulnerabilities) {
                        let score = 0;
                        let cveSeverity: Severity = "info";
                        score = v.cve.metrics.cvssMetricV31?.[0]?.cvssData.baseScore;
                        if (score >= 9.0 && score <= 10.0) {
                            cveSeverity = "critical";
                        } else if (score >= 7.0 && score <= 8.9) {
                            cveSeverity = "high";
                        } else if (score >= 4 && score <= 6.9) {
                            cveSeverity = "medium";
                        } else if (score >= 0.1 && score <= 3.9) {
                            cveSeverity = "low";
                        }

                        findings.push({
                            title: `CVE ID : '${v.cve.id}'`,
                            severity: cveSeverity,
                            risk: v.cve.descriptions[0].value,
                            category: `CVE`,
                            recommendation: `Update ${s.product} for the latest version`,
                        })
                    }
                }
            } catch (error) {
                console.log(`Error : ${error}`);
            }
        } catch (error) {
            console.log(`Error : ${error}`);
        }
    }

    return findings;
}
