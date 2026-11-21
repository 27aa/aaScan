/*
   Rôle : couche 2, analyse du contenu HTML/JS (CSRF, XSS, mixed content...)
*/
import { type Finding } from "../types.js";

export async function contentVerify(
    res: Response,
): Promise<Finding[]> {
    const findings: Finding[] = [];
    try {
        const html: string = await res.text();
        if (html.includes("http://")) {
            const f: Finding = {
                title: "mixed content",
                severity: "medium",
                risk: "Resources loaded over http:// on an https page can be intercepted or modified (MITM)",
                category: "Content",
                recommendation: "Load all resources over https",
            };
            findings.push(f);
        }
    } catch (error) {
        console.log(`Error ${error}`);
    }
    return findings;
}
