import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {test} from 'node:test';

const repo = new URL('../../', import.meta.url);
const exists = (path) => existsSync(new URL(path, repo));
const read = (path) => readFileSync(new URL(path, repo), 'utf8');
const redirects = JSON.parse(read('.github/pages/redirects.json'));

const guides = [
  'getting-started', 'workspaces', 'remote-servers', 'remote-operations',
  'workload-deployment', 'monitoring', 'alerts-notifications', 'billing',
  'settings', 'security', 'coming-soon', 'troubleshooting',
];

test('preserves both locales for each Console guide', () => {
  for (const id of guides) {
    assert.ok(exists(`docs/consumer-facing/${id}.md`), `fa:${id}`);
    assert.ok(exists(`i18n/en/docusaurus-plugin-content-docs/current/${id}.md`), `en:${id}`);
    for (const [prefix, locale] of [['', 'fa'], ['/en', 'en']]) {
      const path = `${prefix}/guide/${id}`;
      assert.deepEqual(redirects.routes.find(([from]) => from === path), [path, path, locale]);
    }
  }
});

test('preserves the localized Console landing redirects', () => {
  assert.equal(redirects.defaultLocale, 'fa');
  assert.deepEqual(redirects.routes.find(([from]) => from === '/'), ['/', '/console/', 'fa']);
  assert.deepEqual(redirects.routes.find(([from]) => from === '/en'), ['/en', '/en/console/', 'en']);
});
