// Generates config.js from environment variables or a local .env file.
const fs = require('fs');
const env = { ...process.env };
if (fs.existsSync('.env')) {
  for (const line of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}
const { SUPABASE_URL, SUPABASE_ANON_KEY } = env;
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('SUPABASE_URL and SUPABASE_ANON_KEY must be set (see .env.example).');
  process.exit(1);
}
fs.writeFileSync('config.js', 'window.PORCHLIGHT_CONFIG = ' + JSON.stringify({ SUPABASE_URL, SUPABASE_ANON_KEY }, null, 2) + ';\n');
console.log('Wrote config.js');
