// Etapa 8: verificación post-deploy SIMULADA. Uso: node scripts/healthcheck.mjs <url>
// Reemplazar por un fetch real al endpoint de salud; falla (exit 1) si no responde 200.
const url = process.argv[2] ?? 'https://example.invalid/health';
console.log(`Healthcheck a ${url} (simulado): OK`);
