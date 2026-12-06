# porchlight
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
    body { background-color: #FAF8F5; color: #2D3136; font-family: system-ui, -apple-system, sans-serif; }
    #map { height: 420px; width: 100%; border-radius: 14px; z-index: 1; }
  </style>
</head>
<body class="pb-20">

  <!-- TOP HEADER -->
  <header class="bg-white border-b border-amber-100 sticky top-0 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
    <div class="flex items-center gap-2">
      <span class="w-4 h-4 rounded-full bg-amber-400 shadow-[0_0_12px_#F59E0B] inline-block"></span>
      <span class="font-bold text-xl tracking-tight text-slate-800">porch light<sup class="text-xs text-slate-500">™</sup></span>
    </div>
    <div id="userBadge" class="hidden flex items-center gap-2 text-xs">
      <span id="rolePill" class="px-2.5 py-1 rounded-full font-semibold bg-amber-100 text-amber-900"></span>
      <button onclick="signOut()" class="text-slate-500 underline">Sign Out</button>
    </div>
  </header>

  <!-- AUTH / SIGN-IN GATE -->
  <section id="authSection" class="max-w-md mx-auto mt-10 px-4">
    <div class="bg-white p-6 rounded-2xl shadow-md border border-slate-100">
      <div class="text-center mb-6">
        <div class="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3 text-2xl">🐾</div>
        <h1 class="text-2xl font-bold text-slate-800">Welcome to Porch Light</h1>
        <p class="text-sm text-slate-500 mt-1">Florida's neighborhood TNR map, stray watch & rescue workspace.</p>
      </div>

      <div class="flex gap-2 mb-4 bg-slate-100 p-1 rounded-lg text-sm font-medium">
        <button id="tabSignIn" onclick="toggleAuthMode('signin')" class="flex-1 py-1.5 rounded-md bg-white shadow-sm text-slate-800">Sign In</button>
        <button id="tabSignUp" onclick="toggleAuthMode('signup')" class="flex-1 py-1.5 rounded-md text-slate-500">Join Free</button>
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
        <input id="password" type="password" required placeholder="Password (min 6 chars)" class="w-full px-3.5 py-2.5 border rounded-xl text-sm" />
        <button type="submit" id="authBtn" class="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm shadow">
          Sign In to Rescue Map
        </button>
      </form>
      <p id="authMsg" class="text-xs text-center text-red-500 mt-3"></p>
    </div>
  </section>

  <!-- MAIN APP WORKSPACE -->
  <main id="appSection" class="hidden max-w-2xl mx-auto px-4 pt-4 space-y-5">

    <!-- HONEYBOOK PIPELINE SUMMARY BAR -->
    <div class="grid grid-cols-4 gap-2 text-center bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
      <div><div id="countSpotted" class="font-bold text-lg text-red-600">0</div><div class="text-[11px] text-slate-500">Spotted</div></div>
      <div><div id="countClaimed" class="font-bold text-lg text-amber-600">0</div><div class="text-[11px] text-slate-500">Claimed</div></div>
      <div><div id="countTNR" class="font-bold text-lg text-blue-600">0</div><div class="text-[11px] text-slate-500">Vet / TNR</div></div>
      <div><div id="countAdopted" class="font-bold text-lg text-emerald-600">0</div><div class="text-[11px] text-slate-500">Safe / Home</div></div>
    </div>

    <!-- VIEW TABS -->
    <div class="flex gap-2 bg-white p-1.5 rounded-xl shadow-sm border border-slate-100 text-sm font-semibold">
      <button onclick="switchTab('map')" id="navMap" class="flex-1 py-2 rounded-lg bg-slate-800 text-white">🗺️ Live Map</button>
      <button onclick="switchTab('feed')" id="navFeed" class="flex-1 py-2 rounded-lg text-slate-600">🏘️ Local Feed</button>
      <button onclick="switchTab('post')" id="navPost" class="flex-1 py-2 rounded-lg text-amber-600">+ Pin Stray</button>
    </div>

    <!-- TAB 1: INTERACTIVE MAP -->
    <div id="viewMap" class="space-y-3">
      <div class="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-semibold text-slate-600">Riverview & Florida TNR Map + Clinics</span>
          <span class="text-[11px] text-slate-400">Tap any pin for status</span>
        </div>
        <div id="map"></div>
      </div>
    </div>

    <!-- TAB 2: NEXTDOOR FEED + HONEYBOOK PIPELINE -->
    <div id="viewFeed" class="hidden space-y-4">
      <div id="casesContainer" class="space-y-4"></div>
    </div>

    <!-- TAB 3: DROP A PIN FORM -->
    <div id="viewPost" class="hidden bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
      <h2 class="font-bold text-lg mb-3">Report a Stray Cat, Colony, or Dog</h2>
      <form onsubmit="createCase(event)" class="space-y-3">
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

  <footer class="text-center text-xs text-slate-400 mt-10">
    © 2026 Porch Light™. All Rights Reserved.
  </footer>

  <script>
    // YOUR SUPABASE URL IS ALREADY ENTERED — PASTE YOUR ANON KEY BELOW:
    const SUPABASE_URL = 'https://supabase.co';
    const SUPABASE_ANON_KEY = 'PASTE_YOUR_SUPABASE_ANON_KEY_HERE';
    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    let authMode = 'signin';
    let currentUser = null;
    let currentProfile = { full_name: 'Neighbor', role: 'Neighbor', zip_code: '33569' };
    let map, markersLayer;

    // RIVERVIEW & HILLSBOROUGH RESCUE CLINICS / HUBS
    const clinics = [
      { name: 'First Ladies Farm & Sanctuary (TNVR)', lat: 27.8342, lng: -82.3018, info: '13028 Shadow Run Blvd, Riverview • (813) 477-9948' },
      { name: 'Hillsborough County Pet Resource Center (Free TNVR)', lat: 27.9496, lng: -82.3418, info: '440 N Falkenburg Rd, Tampa • (813) 301-7387' },
      { name: 'CARE No-Kill Shelter', lat: 27.7128, lng: -82.4112, info: '1528 27th St SE, Ruskin • (813) 645-2273' },
      { name: 'PetSmart Valrico Adoption Hub', lat: 27.8936, lng: -82.2435, info: '3313 Lithia Pinecrest Rd, Valrico' }
    ];

    function toggleAuthMode(mode) {
      authMode = mode;
      document.getElementById('signupFields').classList.toggle('hidden', mode === 'signin');
      document.getElementById('tabSignIn').className = mode === 'signin' ? 'flex-1 py-1.5 rounded-md bg-white shadow-sm text-slate-800' : 'flex-1 py-1.5 rounded-md text-slate-500';
      document.getElementById('tabSignUp').className = mode === 'signup' ? 'flex-1 py-1.5 rounded-md bg-white shadow-sm text-slate-800' : 'flex-1 py-1.5 rounded-md text-slate-500';
      document.getElementById('authBtn').innerText = mode === 'signin' ? 'Sign In to Rescue Map' : 'Create Free Account';
    }
     sb_publishable_pkKU5IN-01CSyGeuda8JiQ_8S31vxMz
    async function handleAuth(e) {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const msg = document.getElementById('authMsg');
      msg.innerText = '';

      if (authMode === 'signup') {
        const fullName = document.getElementById('fullName').value || 'Community Member';
        const zipCode = document.getElementById('zipCode').value || '33569';
        const role = document.getElementById('userRole').value;
        const { data, error } = await sb.auth.signUp({ email, password });
        if (error) { msg.innerText = error.message; return; }
        if (data.user) {
          await sb.from('profiles').insert({ id: data.user.id, full_name: fullName, zip_code: zipCode, role });
        }
        msg.className = 'text-xs text-center text-emerald-600 mt-3';
        msg.innerText = 'Account created! Signing you in...';
        setTimeout(() => initSession(data.user), 800);
      } else {
