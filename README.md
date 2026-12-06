<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Porch Light™ — Florida TNR & Stray Rescue Network</title>
  <script src="https://tailwindcss.com"></script>
  <link rel="stylesheet" href="https://unpkg.com" />
  <script src="https://unpkg.com"></script>
  <script src="https://jsdelivr.net"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background-color: #FAF8F5; color: #2D3136; font-family: system-ui, -apple-system, sans-serif; }
    #map { height: 420px; width: 100%; border-radius: 14px; z-index: 1; }
    .porch-light-logo { height: 50px; width: auto; }
    .indicator-bubble { font-size: 12px; padding: 3px 8px; border-radius: 12px; display: inline-block; margin: 2px; }
    .spotted { background-color: #FEE2E2; color: #991B1B; }
    .claimed { background-color: #FEF3C7; color: #92400E; }
    .tnr { background-color: #DBEAFE; color: #1E3A8A; }
    .adopted { background-color: #DCFCE7; color: #166534; }
  </style>
</head>
<body class="pb-20">
  <header class="bg-white border-b border-amber-100 sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
    <div class="flex items-center gap-2">
      <img src="Porchlightimage.png" alt="Porch Light Logo" class="porch-light-logo" onerror="this.style.display='none'">
      <span class="font-bold text-xl tracking-tight text-slate-800">porch light<sup class="text-xs text-slate-500">™</sup></span>
    </div>
    <div id="userBadge" class="hidden flex items-center gap-2 text-xs">
      <span id="rolePill" class="px-2.5 py-1 rounded-full font-semibold bg-amber-100 text-amber-900"></span>
      <button type="button" onclick="signOut()" class="text-slate-500 underline hover:text-slate-700">Sign Out</button>
    </div>
  </header>
  <section id="authSection" class="max-w-md mx-auto mt-10 px-4">
    <div class="bg-white p-6 rounded-2xl shadow-md border border-slate-100">
      <div class="text-center mb-6">
        <div class="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3 text-2xl">🐾</div>
        <h1 class="text-2xl font-bold text-slate-800">Welcome to Porch Light</h1>
        <p class="text-sm text-slate-500 mt-1">Florida's neighborhood TNR map, stray watch & rescue workspace.</p>
      </div>
      <div class="flex gap-2 mb-4 bg-slate-100 p-1 rounded-lg text-sm font-medium">
        <button id="tabSignIn" type="button" onclick="toggleAuthMode('signin')" class="flex-1 py-1.5 rounded-md bg-white shadow-sm text-slate-800">Sign In</button>
        <button id="tabSignUp" type="button" onclick="toggleAuthMode('signup')" class="flex-1 py-1.5 rounded-md text-slate-500">Join Free</button>
      </div>
      <form id="authForm" onsubmit="handleAuth(event)" class="space-y-3">
        <div id="signupFields" class="hidden space-y-3">
          <input id="fullName" type="text" placeholder="Full Name" class="w-full px-3.5 py-2.5 border rounded-xl text-sm" />
          <input id="zipCode" type="text" placeholder="Florida Zip Code (e.g. 33569)" class="w-full px-3.5 py-2.5 border rounded-xl text-sm" />
          <select id="userRole" class="w-full px-3.5 py-2.5 border rounded-xl text-sm bg-white">
            <option value="Neighbor">Role: Neighbor / Stray Spotter</option>
            <option value="Verified Trapper">Role: Verified TNR Trapper</option>
          </select>
        </div>
        <input id="email" type="email" required placeholder="Email Address" class="w-full px-3.5 py-2.5 border rounded-xl text-sm" />
        <input id="password" type="password" required minlength="6" placeholder="Password (min 6 chars)" class="w-full px-3.5 py-2.5 border rounded-xl text-sm" />
        <button type="submit" id="authBtn" class="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm shadow">
          Sign In to Rescue Map
        </button>
      </form>
      <p id="authMsg" class="text-xs text-center text-red-500 mt-3"></p>
    </div>
  </section>
  <main id="appSection" class="hidden max-w-2xl mx-auto px-4 pt-4 space-y-5">
    <div class="grid grid-cols-4 gap-2 text-center bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
      <div>
        <div id="countSpotted" class="font-bold text-lg text-red-600">0</div>
        <div class="text-[11px] text-slate-500">Spotted</div>
      </div>
      <div>
        <div id="countClaimed" class="font-bold text-lg text-amber-600">0</div>
        <div class="text-[11px] text-slate-500">Claimed</div>
      </div>
      <div>
        <div id="countTNR" class="font-bold text-lg text-blue-600">0</div>
        <div class="text-[11px] text-slate-500">Vet / TNR</div>
      </div>
      <div>
        <div id="countAdopted" class="font-bold text-lg text-emerald-600">0</div>
        <div class="text-[11px] text-slate-500">Safe / Home</div>
      </div>
    </div>
    <div class="flex gap-2 bg-white p-1.5 rounded-xl shadow-sm border border-slate-100 text-sm font-semibold">
      <button type="button" onclick="switchTab('map')" id="navMap" class="flex-1 py-2 rounded-lg bg-slate-800 text-white">🗺️ Live Map</button>
      <button type="button" onclick="switchTab('feed')" id="navFeed" class="flex-1 py-2 rounded-lg text-slate-600">🏘️ Local Feed</button>
      <button type="button" onclick="switchTab('post')" id="navPost" class="flex-1 py-2 rounded-lg text-amber-600">+ Pin Stray</button>
    </div>
    <div id="viewMap" class="space-y-3">
      <div class="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-semibold text-slate-600">Riverview & Florida TNR Map + Clinics</span>
          <span class="text-[11px] text-slate-400">Tap any pin for status</span>
        </div>
        <div id="map"></div>
      </div>
    </div>
    <div id="viewFeed" class="hidden space-y-4">
      <div id="casesContainer" class="space-y-4"></div>
    </div>
    <div id="viewPost" class="hidden bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
      <h2 class="font-bold text-lg mb-3">Report a Stray Cat, Colony, or Dog</h2>
      <form id="caseForm" onsubmit="createCase(event)" class="space-y-3">
        <select id="animalType" class="w-full px-3.5 py-2.5 border rounded-xl text-sm bg-white">
          <option value="Cat (Single)">Cat (Single)</option>
          <option value="Cat Colony (Multiple)">Cat Colony (Multiple)</option>
          <option value="Kittens">Kittens</option>
          <option value="Dog">Dog</option>
        </select>
        <input id="neighborhood" required type="text" placeholder="Neighborhood / Cross Streets (e.g. Summerfield, Riverview)" class="w-full px-3.5 py-2.5 border rounded-xl text-sm" />
        <input id="caseZip" required type="text" placeholder="Zip Code (e.g. 33569)" class="w-full px-3.5 py-2.5 border rounded-xl text-sm" />
        <textarea id="description" required rows="3" placeholder="Describe markings, ear-tip status, collar, or temperament..." class="w-full px-3.5 py-2.5 border rounded-xl text-sm"></textarea>
        <button type="submit" class="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm">
          Post to Live Map & Alert Trappers
        </button>
      </form>
    </div>
  </main>
  <footer class="text-center text-xs text-slate-400 mt-10 pb-5">
    © 2026 Porch Light™. All Rights Reserved. | Florida TNR & Stray Rescue Network
  </footer>
  <script>
    const SUPABASE_URL = 'https://azrpjssldkqbpqdjrjhm.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_pkKU5IN-01CSyGeuda8JiQ_8S31vxMz';
    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    let authMode = 'signin';
    let currentUser = null;
    let currentProfile = { full_name: 'Neighbor', role: 'Neighbor', zip_code: '33569' };
    let map = null;
    let markersLayer = null;
    const clinics = [
      { name: 'First Ladies Farm & Sanctuary (TNVR)', lat: 27.8342, lng: -82.3018, info: '13028 Shadow Run Blvd, Riverview • (813) 477-9948' },
      { name: 'Hillsborough County Pet Resource Center (Free TNVR)', lat: 27.9496, lng: -82.3418, info: '440 N Falkenburg Rd, Tampa • (813) 301-7387' },
      { name: 'CARE No-Kill Shelter', lat: 27.7128, lng: -82.4112, info: '1528 27th St SE, Ruskin • (813) 645-2273' },
      { name: 'PetSmart Valrico Adoption Hub', lat: 27.8936, lng: -82.2435, info: '3313 Lithia Pinecrest Rd, Valrico' }
    ];
    window.addEventListener('DOMContentLoaded', async () => {
      try {
        const { data: { session } } = await sb.auth.getSession();
        if (session?.user) {
          await initSession(session.user);
        }
      } catch (err) {
        console.error('Session check failed:', err);
      }
    });
    function toggleAuthMode(mode) {
      authMode = mode;
      const signupFields = document.getElementById('signupFields');
      const tabSignIn = document.getElementById('tabSignIn');
      const tabSignUp = document.getElementById('tabSignUp');
      const authBtn = document.getElementById('authBtn');
      const msg = document.getElementById('authMsg');
      msg.innerText = '';
      if (mode === 'signup') {
        signupFields.classList.remove('hidden');
        tabSignUp.className = 'flex-1 py-1.5 rounded-md bg-white shadow-sm text-slate-800';
        tabSignIn.className = 'flex-1 py-1.5 rounded-md text-slate-500';
        authBtn.innerText = 'Create Free Rescue Account';
      } else {
        signupFields.classList.add('hidden');
        tabSignIn.className = 'flex-1 py-1.5 rounded-md bg-white shadow-sm text-slate-800';
        tabSignUp.className = 'flex-1 py-1.5 rounded-md text-slate-500';
        authBtn.innerText = 'Sign In to Rescue Map';
      }
    }
    async function handleAuth(e) {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const msg = document.getElementById('authMsg');
      const authBtn = document.getElementById('authBtn');
      msg.className = 'text-xs text-center text-slate-500 mt-3';
      msg.innerText = 'Connecting...';
      authBtn.disabled = true;
      try {
        if (authMode === 'signup') {
          const fullName = document.getElementById('fullName').value.trim() || 'Neighbor';
          const zipCode = document.getElementById('zipCode').value.trim() || '33569';
          const role = document.getElementById('userRole').value;
          const { data, error } = await sb.auth.signUp({
            email,
            password,
            options: { data: { full_name: fullName, zip_code: zipCode, role } }
          });
          if (error) throw error;
          if (data.user && !data.session) {
            msg.className = 'text-xs text-center text-emerald-600 mt-3 font-medium';
            msg.innerText = 'Account created! Check your email to confirm, then sign in.';
          } else if (data.user) {
            await initSession(data.user);
          }
        } else {
          const { data, error } = await sb.auth.signInWithPassword({ email, password });
          if (error) throw error;
          if (data.user) await initSession(data.user);
        }
      } catch (err) {
        msg.className = 'text-xs text-center text-red-500 mt-3';
        msg.innerText = err.message || 'Authentication failed.';
      } finally {
        authBtn.disabled = false;
      }
    }
    async function initSession(user) {
      currentUser = user;
      const meta = user.user_metadata || {};
      currentProfile = {
        full_name: meta.full_name || 'Neighbor',
        role: meta.role || 'Neighbor',
        zip_code: meta.zip_code || '33569'
      };
      document.getElementById('authSection').classList.add('hidden');
      document.getElementById('appSection').classList.remove('hidden');
      document.getElementById('userBadge').classList.remove('hidden');
      document.getElementById('rolePill').innerText = `${currentProfile.full_name} • ${currentProfile.role}`;
      initMap();
      await loadCases();
    }
    async function signOut() {
      await sb.auth.signOut();
      currentUser = null;
      document.getElementById('appSection').classList.add('hidden');
      document.getElementById('userBadge').classList.add('hidden');
      document.getElementById('authSection').classList.remove('hidden');
    }
    function switchTab(tab) {
      ['viewMap', 'viewFeed', 'viewPost'].forEach(id => document.getElementById(id).classList.add('hidden'));
      document.getElementById('navMap').className = 'flex-1 py-2 rounded-lg text-slate-600';
      document.getElementById('navFeed').className = 'flex-1 py-2 rounded-lg text-slate-600';
      document.getElementById('navPost').className = 'flex-1 py-2 rounded-lg text-amber-600';
      if (tab === 'map') {
        document.getElementById('viewMap').classList.remove('hidden');
        document.getElementById('navMap').className = 'flex-1 py-2 rounded-lg bg-slate-800 text-white';
        if (map) setTimeout(() => map.invalidateSize(), 100);
      } else if (tab === 'feed') {
        document.getElementById('viewFeed').classList.remove('hidden');
        document.getElementById('navFeed').className = 'flex-1 py-2 rounded-lg bg-slate-800 text-white';
      } else if (tab === 'post') {
        document.getElementById('viewPost').classList.remove('hidden');
        document.getElementById('navPost').className = 'flex-1 py-2 rounded-lg bg-amber-500 text-white';
      }
    }
    function initMap() {
      if (map) return;
      map = L.map('map').setView([27.8661, -82.3265], 11);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);
      markersLayer = L.layerGroup().addTo(map);
      clinics.forEach(c => {
        L.marker([c.lat, c.lng])
          .addTo(map)
          .bindPopup(`<strong>🏥 ${c.name}</strong><br><span style="font-size:12px;">${c.info}</span>`);
      });
    }
    async function loadCases() {
      const container = document.getElementById('casesContainer');
      const { data, error } = await sb.from('cases').select('*').order('created_at', { ascending: false });
      if (error) {
        container.innerHTML = `<div class="bg-white p-4 rounded-xl text-sm text-slate-500 text-center">No cases loaded yet (${error.message}). Click "+ Pin Stray" to report the first sighting!</div>`;
        return;
      }
      const cases = data || [];
      document.getElementById('countSpotted').innerText = cases.filter(c => (c.status || 'spotted') === 'spotted').length;
      document.getElementById('countClaimed').innerText = cases.filter(c => c.status === 'claimed').length;
      document.getElementById('countTNR').innerText = cases.filter(c => c.status === 'tnr').length;
      document.getElementById('countAdopted').innerText = cases.filter(c => c.status === 'adopted').length;
      if (markersLayer) markersLayer.clearLayers();
      if (cases.length === 0) {
        container.innerHTML = `<div class="bg-white p-6 rounded-2xl text-center text-sm text-slate-500 border border-slate-100">No active sightings reported yet. Tap <strong>+ Pin Stray</strong> to add the first one!</div>`;
        return;
      }
      container.innerHTML = cases.map(c => {
        const status = c.status || 'spotted';
        const lat = c.lat || (27.8661 + (Math.random() - 0.5) * 0.06);
        const lng = c.lng || (-82.3265 + (Math.random() - 0.5) * 0.06);
        if (markersLayer) {
          L.circleMarker([lat, lng], {
            radius: 9,
            fillColor: status === 'adopted' ? '#16A34A' : status === 'tnr' ? '#2563EB' : status === 'claimed' ? '#D97706' : '#DC2626',
            color: '#fff',
            weight: 2,
            fillOpacity: 0.9
          }).addTo(markersLayer).bindPopup(`<strong>🐾 ${c.animal_type || 'Stray'}</strong><br>${c.neighborhood || ''} (${c.zip_code || ''})<br><em>${c.description || ''}</em>`);
        }
        return `
          <div class="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-2">
            <div class="flex items-center justify-between">
              <span class="font-bold text-slate-800">${c.animal_type || 'Stray'}</span>
              <span class="indicator-bubble ${status}">${status.toUpperCase()}</span>
            </div>
            <div class="text-xs text-slate-500">📍 ${c.neighborhood || 'Riverview'} • ${c.zip_code || ''}</div>
            <p class="text-sm text-slate-700">${c.description || ''}</p>
            <div class="flex gap-2 pt-2">
              <button type="button" onclick="updateStatus('${c.id}', 'claimed')" class="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 text-xs font-medium">Claim</button>
              <button type="button" onclick="updateStatus('${c.id}', 'tnr')" class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 text-xs font-medium">Vet / TNR</button>
              <button type="button" onclick="updateStatus('${c.id}', 'adopted')" class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-medium">Safe / Home</button>
            </div>
          </div>
        `;
      }).join('');
    }
    async function createCase(e) {
      e.preventDefault();
      const payload = {
        animal_type: document.getElementById('animalType').value,
        neighborhood: document.getElementById('neighborhood').value.trim(),
  <script>
    const SUPABASE_URL = 'https://azrpjssldkqbpqdjrjhm.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_pkKU5IN-01CSyGeuda8JiQ_8S31vxMz';
    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    let authMode = 'signin';
    let currentUser = null;
    let currentProfile = { full_name: 'Neighbor', role: 'Neighbor', zip_code: '33569' };
    let map = null;
    let markersLayer = null;
    const clinics = [
      { name: 'First Ladies Farm & Sanctuary (TNVR)', lat: 27.8342, lng: -82.3018, info: '13028 Shadow Run Blvd, Riverview • (813) 477-9948' },
      { name: 'Hillsborough County Pet Resource Center (Free TNVR)', lat: 27.9496, lng: -82.3418, info: '440 N Falkenburg Rd, Tampa • (813) 301-7387' },
      { name: 'CARE No-Kill Shelter', lat: 27.7128, lng: -82.4112, info: '1528 27th St SE, Ruskin • (813) 645-2273' },
      { name: 'PetSmart Valrico Adoption Hub', lat: 27.8936, lng: -82.2435, info: '3313 Lithia Pinecrest Rd, Valrico' }
    ];
    window.addEventListener('DOMContentLoaded', async () => {
      try {
        const { data: { session } } = await sb.auth.getSession();
        if (session?.user) await initSession(session.user);
      } catch (err) { console.error(err); }
    });
    function toggleAuthMode(mode) {
      authMode = mode;
      const signupFields = document.getElementById('signupFields');
      const tabSignIn = document.getElementById('tabSignIn');
      const tabSignUp = document.getElementById('tabSignUp');
      const authBtn = document.getElementById('authBtn');
      document.getElementById('authMsg').innerText = '';
      if (mode === 'signup') {
        signupFields.classList.remove('hidden');
        tabSignUp.className = 'flex-1 py-1.5 rounded-md bg-white shadow-sm text-slate-800';
        tabSignIn.className = 'flex-1 py-1.5 rounded-md text-slate-500';
        authBtn.innerText = 'Create Free Rescue Account';
      } else {
        signupFields.classList.add('hidden');
        tabSignIn.className = 'flex-1 py-1.5 rounded-md bg-white shadow-sm text-slate-800';
        tabSignUp.className = 'flex-1 py-1.5 rounded-md text-slate-500';
        authBtn.innerText = 'Sign In to Rescue Map';
      }
    }
    async function handleAuth(e) {
      e.preventDefault();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const msg = document.getElementById('authMsg');
      const authBtn = document.getElementById('authBtn');
      msg.className = 'text-xs text-center text-slate-500 mt-3';
      msg.innerText = 'Connecting...';
      authBtn.disabled = true;
      try {
        if (authMode === 'signup') {
          const fullName = document.getElementById('fullName').value.trim() || 'Neighbor';
          const zipCode = document.getElementById('zipCode').value.trim() || '33569';
          const role = document.getElementById('userRole').value;
          const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: fullName, zip_code: zipCode, role } } });
          if (error) throw error;
          if (data.user && !data.session) {
            msg.className = 'text-xs text-center text-emerald-600 mt-3 font-medium';
            msg.innerText = 'Account created! Check your email to confirm, then sign in.';
          } else if (data.user) { await initSession(data.user); }
        } else {
          const { data, error } = await sb.auth.signInWithPassword({ email, password });
          if (error) throw error;
          if (data.user) await initSession(data.user);
        }
      } catch (err) {
        msg.className = 'text-xs text-center text-red-500 mt-3';
        msg.innerText = err.message || 'Authentication failed.';
      } finally { authBtn.disabled = false; }
    }
