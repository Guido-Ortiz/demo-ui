// Etapas 5 y 7: despliegue SIMULADO. Uso: node scripts/deploy.mjs <qa|prod>
// Reemplazar el cuerpo por el deploy real (az webapp deploy, kubectl, rsync, etc.).
import { readFileSync } from 'node:fs';

const env = process.argv[2];
if (!['qa', 'prod'].includes(env)) throw new Error(`entorno inválido: ${env}`);

const { sha } = JSON.parse(readFileSync('dist/version.json', 'utf8'));
console.log(`Desplegando build ${sha} a ${env} (simulado)`);
