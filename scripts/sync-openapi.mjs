// Sync the public document from the dashboard or from a local export.
import { readFile, writeFile } from 'node:fs/promises';

async function load(source = 'https://app.runonplatform.com') {
  if (!/^https?:\/\//.test(source)) return JSON.parse(await readFile(source, 'utf8'));
  const response = await fetch(new URL('/api/v1/openapi.json', source), { cache: 'no-store' });
  if (!response.ok) throw new Error('OpenAPI request failed with HTTP ' + response.status);
  return response.json();
}

const spec = await load(process.argv[2]);
if (spec.info?.title !== 'Platform API' || !spec.paths?.['/token']?.get ||
    !spec.paths['/apps/{appId}/environments/{environment}/backups']?.get || spec.paths['/sites']) {
  throw new Error('Expected the app-based Platform API document.');
}
spec.servers = [{ url: 'https://app.runonplatform.com/api/v1' }];

const configPath = new URL('../docs.json', import.meta.url);
const config = JSON.parse(await readFile(configPath, 'utf8'));
const tab = config.navigation.tabs.find(({ tab }) => tab === 'API reference');
const file = 'api-reference/openapi.json';
// Preserve the authored guides and rebuild only groups backed by this spec.
const groups = [];
let count = 0;
for (const [path, methods] of Object.entries(spec.paths)) {
  for (const [method, operation] of Object.entries(methods)) {
    if (!['get', 'post', 'put', 'patch', 'delete'].includes(method)) continue;
    const labels = operation['x-navigation'];
    if (!Array.isArray(labels) || !labels.length) throw new Error('Missing navigation for ' + path);
    let pages = groups;
    for (const label of labels) {
      let group = pages.find((item) => item.group === label);
      if (!group) {
        group = { group: label, ...(pages === groups && { openapi: file }), pages: [] };
        pages.push(group);
      }
      pages = group.pages;
    }
    pages.push(method.toUpperCase() + ' ' + path);
    count++;
  }
}
const order = ['Apps', 'Sandboxes', 'Organization', 'Billing', 'Support tickets', 'Catalogue'];
groups.sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
tab.groups = [...tab.groups.filter((group) => group.openapi !== file), ...groups];
await writeFile(new URL('../' + file, import.meta.url), JSON.stringify(spec, null, 2) + '\n');
await writeFile(configPath, JSON.stringify(config, null, 2) + '\n');
console.log('Updated ' + count + ' API operations and their navigation.');
