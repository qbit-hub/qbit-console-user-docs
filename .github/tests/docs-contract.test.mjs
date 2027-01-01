import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {test} from 'node:test';

const repo = new URL('../../', import.meta.url);
const exists = (path) => existsSync(new URL(path, repo));

const guides = [
  'getting-started', 'workspaces', 'remote-servers', 'remote-operations',
  'workload-deployment', 'monitoring', 'alerts-notifications', 'billing',
  'settings', 'security', 'coming-soon', 'troubleshooting',
];

test('preserves both locales for each Console guide', () => {
  for (const id of guides) {
    assert.ok(exists(`docs/consumer-facing/${id}.md`), `fa:${id}`);
    assert.ok(exists(`i18n/en/docusaurus-plugin-content-docs/current/${id}.md`), `en:${id}`);
  }
});
