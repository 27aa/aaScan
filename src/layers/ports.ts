/*
   Rôle : couche 3, scan de ports via nmap et parsing de sa sortie
*/
import { execFile } from "child_process";
import { promisify } from "util";

export async function runShell(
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
