/*
   Rôle : couche 3, scan de ports via nmap et parsing de sa sortie
*/
import { execFile } from "child_process";

export function runShell(command: string, options: string[]) {

  execFile(command, options, (error, stdout, stderr) => {
    if (error) {
      console.error(`Erreur d'exécution : ${error.message}`);
      return;
    }
    if (stderr) {
      console.info(`Erreur standard : ${stderr}`);
    }
    console.log(`Resultat : \n${stdout}`);
  });
}
