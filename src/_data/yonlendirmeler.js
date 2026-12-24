// Etkin yönlendirme listesi: redirects.json.
import fs from 'node:fs';
export default JSON.parse(fs.readFileSync(new URL('./redirects.json', import.meta.url), 'utf8')).redirects;
