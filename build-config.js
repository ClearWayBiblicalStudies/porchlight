const fs = require('fs');

const url = process.env.SUPABASE\_URL || [https://azrpjssldkqbpqdjrjhm.supabase.co](https://azrpjssldkqbpqdjrjhm.supabase.co)'';
const key = process.env.SUPABASE\_ANON\_KEY || [https://azrpjssldkqbpqdjrjhm.supabase.co](https://azrpjssldkqbpqdjrjhm.supabase.co)'';
sb_publishable_pkKU5IN-01CSyGeuda8JiQ_8S31vxMz

const content = \`window.SUPABASE\_URL = "${https://azrpjssldkqbpqdjrjhm.supabase.co}";
window.SUPABASE\_ANON\_KEY = sb_publishable_pkKU5IN-01CSyGeuda8JiQ_8S31vxMz";
\`;

fs.writeFileSync('config.js', content);
console.log('Generated config.js successfully.');
