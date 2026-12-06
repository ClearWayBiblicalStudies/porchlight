const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const script = html.match(/<script src="config\.js"><\/script>\s*<script>([\s\S]*?)<\/script>/)[1];

function setup(config, options = {}) {
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) {
      const classes = new Set(['appSection', 'userBadge', 'viewFeed', 'viewPost'].includes(id) ? ['hidden'] : []);
      elements.set(id, {
        value: '', innerText: '', innerHTML: '', className: '', disabled: false,
        classList: {
          add: value => classes.add(value),
          remove: value => classes.delete(value),
          contains: value => classes.has(value),
          toggle(value, force) {
            if (force ?? !classes.has(value)) classes.add(value);
            else classes.delete(value);
          }
        },
        reset() {},
        querySelectorAll() { return []; }
      });
    }
    return elements.get(id);
  }
  const user = { id: 'user-id', user_metadata: { full_name: 'Neighbor', zip_code: '33569' } };
  let authListener;
  let clientCalls = 0;
  const sb = {
    auth: {
      onAuthStateChange(callback) { authListener = callback; },
      async signInWithPassword() {
        if (options.authError) return { error: { message: options.authError } };
        setTimeout(() => authListener('SIGNED_IN', { user }), 0);
        return { data: { user }, error: null };
      }
    },
    from() {
      return {
        select() { return this; },
        eq() { return this; },
        async maybeSingle() { return { data: null, error: options.profileError ? { message: options.profileError } : null }; },
        async insert() { return { error: null }; },
        async order() { return { data: [], error: null }; }
      };
    }
  };
  const layer = { addTo() { return this; }, bindPopup() { return this; }, clearLayers() {} };
  const map = { setView() { return this; }, on() {}, invalidateSize() {} };
  const leaflet = { map: () => map, tileLayer: () => layer, layerGroup: () => layer, marker: () => layer };
  const context = {
    URL, setTimeout, console,
    document: {
      getElementById: element,
      createElement() {
        return {
          set textContent(value) {
            this.innerHTML = String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          }
        };
      }
    },
    window: { ...config, L: leaflet, supabase: { createClient() { clientCalls++; return sb; } } },
    L: leaflet
  };
  vm.createContext(context);
  vm.runInContext(script, context);
  return { context, element, clientCalls: () => clientCalls };
}

function realConfig() {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'config.js'), 'utf8'), context);
  return context.window;
}

test('the checked-in project configuration initializes Supabase', () => {
  const app = setup(realConfig());
  assert.equal(app.clientCalls(), 1);
  assert.equal(app.element('authMsg').innerText, '');
});

test('placeholder project URL and truncated key produce a configuration error', () => {
  for (const config of [
    { SUPABASE_URL: 'https://supabase.co', SUPABASE_ANON_KEY: 'sb_publishable_test' },
    { SUPABASE_URL: 'https://project.supabase.co', SUPABASE_ANON_KEY: 'sb_publishable_test...' }
  ]) {
    const app = setup(config);
    assert.equal(app.clientCalls(), 0);
    assert.match(app.element('authMsg').innerText, /not configured/i);
  }
});

test('successful sign-in opens the workspace', async () => {
  const app = setup(realConfig());
  await app.context.handleAuth({ preventDefault() {} });
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(app.element('authSection').classList.contains('hidden'), true);
  assert.equal(app.element('appSection').classList.contains('hidden'), false);
  assert.match(app.element('casesContainer').innerHTML, /No cases yet/);
  assert.doesNotMatch(app.element('authMsg').innerText, /Could not load/);
});

test('authentication and profile failures remain visible', async () => {
  const auth = setup(realConfig(), { authError: 'Invalid login credentials' });
  await auth.context.handleAuth({ preventDefault() {} });
  assert.match(auth.element('authMsg').innerText, /Invalid login credentials/);

  const profile = setup(realConfig(), { profileError: 'profiles table missing' });
  await profile.context.handleAuth({ preventDefault() {} });
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.match(profile.element('authMsg').innerText, /profiles table missing/);
  assert.equal(profile.element('appSection').classList.contains('hidden'), true);
});
