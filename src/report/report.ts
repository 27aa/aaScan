/*
   Rôle : couche 5, agrégation et affichage trié des findings
*/

import type { Finding } from "../types.js";
import { writeFile } from "fs/promises";

function sectionMd(titre: string, findigs: Finding[]): string {
    let md: string = `## ${titre}`;
    md += `\n`;
    md += `\n`;

    if (findigs.length === 0) {
        md += `Aucun findings`;
        md += `\n`;
        md += `\n`;
    } else {
        findigs.forEach((f) => {
            md += `### ${f.title}`;
            md += `\n`;
            md += `|||`;
            md += `\n`;
            md += `|---|---|`;
            md += `\n`;
            md += `|Severity|${f.severity}|`;
            md += `\n`;
            md += `|Risk|${f.risk}|`;
            md += `\n`;
            md += `|Category|${f.category}|`;
            md += `\n`;
            md += `|Recommendation|${f.recommendation}|`;
            md += `\n`;
            md += `\n`;
        });
    }
    return md;
}

export async function generateReport(
    target: string,
    headerFindings: Finding[],
    contentFindings: Finding[],
    portsFindings: Finding[],
    cveFindings: Finding[],
): Promise<void> {
    let report = `# Scan report of ${target}`;
    report += `\n`;
    report += `\n`;
    report += sectionMd("Security Headers", headerFindings);
    report += sectionMd("Content", contentFindings);
    report += sectionMd("Open ports", portsFindings);
    report += sectionMd("CVE", cveFindings);

    await writeFile("report.md", report);
}
