import { requestUrl } from "./utils/http.js";
import { headersVerify } from "./layers/headers.js";
import { contentVerify } from "./layers/content.js";
import { portsVerify } from "./layers/ports.js";
import { cveVerify } from "./layers/cve.js";
import { type Finding, type ScanResult } from "./types.js";

export async function scan(target: string): Promise<ScanResult> {
    let scanResult: ScanResult = {
        target: target,
        headers: [],
        content: [],
        ports: [],
        cve: []
    }
    const res = await requestUrl(target);

    if (res?.ok) {
        scanResult.headers = headersVerify(res);
        scanResult.content = await contentVerify(res);
    }

    const portsFindings = await portsVerify(target);
    scanResult.ports = portsFindings.findings;

    const cveFindings = await cveVerify(portsFindings.services);
    scanResult.cve = cveFindings;

    return scanResult;
}

// await generateReport(target, headerFindings, contentFindings, portsFindings.findings, cveFindings);
