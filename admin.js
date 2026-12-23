/* TapSpot admin bundle: loaded only for ?admin=1 / ?reseller=1 */
(function(){var h="<div id=\"admin-auth-modal\" class=\"hidden fixed inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex items-center justify-center p-4\">\n    <div class=\"max-w-sm w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-center shadow-2xl relative\">\n      <button type=\"button\" onclick=\"document.getElementById('admin-auth-modal').classList.add('hidden'); showPublicHome();\" class=\"absolute top-4 right-4 text-slate-400 hover:text-white\" title=\"Back to Home\"><i data-lucide=\"x\" class=\"w-5 h-5\"></i></button>\n      <div class=\"w-14 h-14 mx-auto rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4\">\n        <i data-lucide=\"shield-lock\" class=\"w-7 h-7\"></i>\n      </div>\n      <h2 class=\"text-lg font-black text-white\">TapSpot Admin Access</h2>\n      <p class=\"text-xs text-slate-400 mt-1 mb-5\">Master administrator panel to manage NFC batches and live routing.</p>\n      \n      <form onsubmit=\"handleAdminLogin(event)\" class=\"space-y-3 text-left\">\n        <div>\n          <label class=\"block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1\">Admin Email</label>\n          <input type=\"email\" id=\"input-admin-email\" placeholder=\"admin@tapspot.in\" autofocus\n            class=\"w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500\">\n        </div>\n        <div>\n          <label class=\"block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1\">Password</label>\n          <input type=\"password\" id=\"input-admin-password\" placeholder=\"••••••••\" required\n            class=\"w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500\">\n        </div>\n        <div id=\"admin-code-box\" class=\"hidden\">\n          <label class=\"block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1\">6-digit code (Authenticator app)</label>\n          <input type=\"text\" id=\"input-admin-code\" inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"7\" placeholder=\"123456\"\n            class=\"w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white tracking-widest focus:outline-none focus:border-indigo-500\">\n        </div>\n        <button type=\"submit\" id=\"btn-admin-login\" class=\"w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 mt-2\">\n          <i data-lucide=\"lock\" class=\"w-4 h-4\"></i>\n          <span>Sign In to Admin Studio</span>\n        </button>\n      </form>\n      <p id=\"admin-pin-err\" class=\"text-[11px] text-rose-400 mt-3 hidden\">Invalid email or password!</p>\n    </div>\n  </div>\n<div id=\"view-reseller\" class=\"hidden min-h-screen bg-slate-950 text-slate-100\">\n    <div id=\"rs-login\" class=\"min-h-screen flex items-center justify-center p-4\">\n      <form onsubmit=\"rsLogin(event)\" class=\"max-w-sm w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-3\">\n        <div class=\"text-center\">\n          <div class=\"w-12 h-12 mx-auto rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3\"><i data-lucide=\"users\" class=\"w-6 h-6\"></i></div>\n          <h1 class=\"text-lg font-black\">TapSpot Reseller</h1>\n          <p class=\"text-xs text-slate-400 mt-1\">Sign in to set up your cards.</p>\n        </div>\n        <input type=\"text\" id=\"rs-login-id\" autocomplete=\"username\" autocapitalize=\"characters\" placeholder=\"Reseller ID (e.g. R001)\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500\">\n        <input type=\"password\" id=\"rs-login-pw\" autocomplete=\"current-password\" placeholder=\"Password\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500\">\n        <p id=\"rs-login-err\" class=\"hidden text-[11px] text-rose-400\"></p>\n        <button type=\"submit\" id=\"rs-login-btn\" class=\"w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold\">Sign in</button>\n      </form>\n    </div>\n\n    <div id=\"rs-panel\" class=\"hidden max-w-3xl mx-auto p-4 sm:p-6 space-y-4\">\n      <div class=\"flex items-center justify-between gap-3\">\n        <div>\n          <h1 class=\"text-lg font-black\">Reseller Panel</h1>\n          <p id=\"rs-who\" class=\"text-xs text-slate-400\"></p>\n        </div>\n        <button onclick=\"rsLogout()\" class=\"px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold text-slate-300\">Sign out</button>\n      </div>\n\n      <div id=\"rs-list-box\" class=\"space-y-3\">\n        <p class=\"text-xs text-slate-400\">These are the cards assigned to you. Set up the shop's details, then press <b>Hand over to shop</b>. After handover you cannot see or change the card.</p>\n        <div id=\"rs-cards\" class=\"space-y-2\"></div>\n      </div>\n\n      <div id=\"rs-edit\" class=\"hidden bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3\">\n        <div class=\"flex items-center justify-between\">\n          <h2 class=\"text-sm font-bold\">Set up <span id=\"rs-edit-id\" class=\"font-mono text-indigo-300\"></span></h2>\n          <button type=\"button\" onclick=\"rsBack()\" class=\"text-xs text-slate-400 hover:text-white\">Back to list</button>\n        </div>\n        <form onsubmit=\"rsSave(event)\" class=\"space-y-3\">\n          <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Shop / Business Name</label><input type=\"text\" id=\"rs-name\" maxlength=\"80\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500\"></div>\n          <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Business Category</label><select id=\"rs-category\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500\"></select></div>\n          <div><label id=\"rs-url-label\" class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Google Review Link</label><input type=\"text\" id=\"rs-url\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono\"></div>\n          <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Instagram Link</label><input type=\"text\" id=\"rs-insta\" maxlength=\"200\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono\"></div>\n          <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">WhatsApp Number</label><input type=\"text\" id=\"rs-wp\" inputmode=\"tel\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono\"></div>\n          <div id=\"rs-extra-fields\" class=\"space-y-3\"></div>\n          <p id=\"rs-save-msg\" class=\"hidden text-xs\"></p>\n          <button type=\"submit\" id=\"rs-save-btn\" class=\"w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold\">Save details</button>\n        </form>\n        <div class=\"pt-3 border-t border-slate-800\">\n          <p class=\"text-[11px] text-slate-400 mb-2\">When everything is correct, hand the card over. A new secret PIN is created for the shop and shown to you once.</p>\n          <button type=\"button\" onclick=\"rsHandover()\" id=\"rs-handover-btn\" class=\"w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold\">Hand over to shop</button>\n        </div>\n      </div>\n    </div>\n  </div>\n<div id=\"view-admin\" class=\"hidden flex-1 flex flex-col\">\n    <!-- Navbar -->\n    <header class=\"no-print border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40\">\n      <div class=\"max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between\">\n        <div class=\"flex items-center gap-3\">\n          <div class=\"w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30\">\n            <i data-lucide=\"zap\" class=\"w-5 h-5\"></i>\n          </div>\n          <div>\n            <div class=\"flex items-center gap-2\">\n              <span class=\"text-base sm:text-lg font-black text-white tracking-tight\">TapSpot Studio</span>\n              <span id=\"sync-badge\" class=\"text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold px-2 py-0.5 rounded-full flex items-center gap-1\">\n                <span id=\"sync-dot\" class=\"w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse\"></span>\n                <span id=\"sync-text\">LOADING…</span>\n              </span>\n            </div>\n            <p class=\"text-[11px] text-slate-400\">TAP Review • HUB 3-in-1 • MNU Menu Control</p>\n          </div>\n        </div>\n\n        <nav class=\"hidden lg:flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800\">\n          <button onclick=\"switchTab('tags')\" id=\"nav-btn-tags\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-slate-800 transition\">\n            Review Standees (TAP)\n          </button>\n          <button onclick=\"switchTab('hub-tags')\" id=\"nav-btn-hub-tags\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition\">\n            Connect Hub (HUB)\n          </button>\n          <button onclick=\"switchTab('one-tags')\" id=\"nav-btn-one-tags\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition\">\n            All-in-One (ONE)\n          </button>\n          <button onclick=\"switchTab('menu-tags')\" id=\"nav-btn-menu-tags\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition\">\n            Menu Tiles (MNU)\n          </button>\n          <button onclick=\"switchTab('saf-tags')\" id=\"nav-btn-saf-tags\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition\">\n            SafeTag (SAF)\n          </button>\n          <button onclick=\"switchTab('batch')\" id=\"nav-btn-batch\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition\">\n            Bulk Generator & Print\n          </button>\n          <button onclick=\"switchTab('qr-studio')\" id=\"nav-btn-qr-studio\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition\">\n            Custom QR Studio\n          </button>\n          <button onclick=\"switchTab('resellers')\" id=\"nav-btn-resellers\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition\">\n            Resellers\n          </button>\n          <button onclick=\"switchTab('partner')\" id=\"nav-btn-partner\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-amber-300 hover:text-white transition\">\n            Partner\n          </button>\n          <button onclick=\"switchTab('site-editor')\" id=\"nav-btn-site-editor\" class=\"px-3.5 py-1.5 rounded-lg text-xs font-bold text-amber-300 hover:text-white transition\">\n            Site Editor\n          </button>\n        </nav>\n\n        <div class=\"flex items-center gap-2\">\n          <button onclick=\"triggerPrintSheet()\" class=\"px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-indigo-600/20 transition\">\n            <i data-lucide=\"printer\" class=\"w-4 h-4\"></i>\n            <span class=\"hidden sm:inline\">Print Sheet</span>\n          </button>\n          <button onclick=\"lockAdmin()\" title=\"Lock Admin Portal\" class=\"p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl text-xs\">\n            <i data-lucide=\"lock\" class=\"w-4 h-4\"></i>\n          </button>\n        </div>\n      </div>\n      <!-- Mobile Tab Bar -->\n      <div class=\"flex lg:hidden items-center gap-1 px-4 pb-2 overflow-x-auto\">\n        <button onclick=\"switchTab('tags')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-800 text-white whitespace-nowrap\">TAP Standees</button>\n        <button onclick=\"switchTab('hub-tags')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-950 text-sky-300 whitespace-nowrap\">HUB 3-in-1</button>\n        <button onclick=\"switchTab('one-tags')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-950 text-yellow-300 whitespace-nowrap\">ONE All-in-One</button>\n        <button onclick=\"switchTab('menu-tags')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-950 text-amber-300 whitespace-nowrap\">MNU Tiles</button>\n        <button onclick=\"switchTab('saf-tags')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-950 text-orange-300 whitespace-nowrap\">SAF SafeTag</button>\n        <button onclick=\"switchTab('batch')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-950 text-emerald-300 whitespace-nowrap\">Bulk & Print</button>\n        <button onclick=\"switchTab('qr-studio')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-950 text-pink-300 whitespace-nowrap\">QR Studio</button>\n        <button onclick=\"switchTab('resellers')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-950 text-sky-300 whitespace-nowrap\">Resellers</button>\n        <button onclick=\"switchTab('partner')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-950 text-amber-300 whitespace-nowrap\">Partner</button>\n        <button onclick=\"switchTab('site-editor')\" class=\"px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-950 text-amber-400 whitespace-nowrap\">Site Editor</button>\n      </div>\n    </header>\n\n    <!-- Sub-header -->\n    <div class=\"no-print bg-slate-900 border-b border-slate-800 py-2.5 px-4 sm:px-6\">\n      <div class=\"max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs\">\n        <div class=\"flex items-center gap-2 text-slate-400\">\n          <i data-lucide=\"globe\" class=\"w-4 h-4 text-indigo-400\"></i>\n          <span>Base Deployment URL:</span>\n        </div>\n        <div class=\"flex items-center gap-2 w-full sm:w-auto\">\n          <input type=\"text\" id=\"cfg-domain\" onchange=\"updateSystemDomain(this.value)\"\n            class=\"bg-slate-950 border border-slate-700 rounded-lg px-3 py-1 text-xs text-indigo-300 font-mono w-full sm:w-80 focus:outline-none focus:border-indigo-500\">\n          <button onclick=\"resetDomainToCurrent()\" title=\"Reset to current browser URL\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold\">\n            Current\n          </button>\n          <button id=\"btn-migrate-pins\" onclick=\"migratePinsToSecrets()\" class=\"hidden px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg text-xs font-bold whitespace-nowrap\">\n            Secure PINs\n          </button>\n          <button onclick=\"downloadBackupJson()\" title=\"Saare cards ka backup (JSON)\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap\">\n            Backup\n          </button>\n          <button onclick=\"openReport()\" title=\"Monthly report: kis card par kitne taps aaye + WhatsApp\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap\">\n            Report\n          </button>\n          <button onclick=\"openStaffGuide('')\" title=\"Staff ke liye print hone wala guide\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap\">\n            Staff guide\n          </button>\n          <button onclick=\"openBulk()\" title=\"Saare cards ek saath: Smart Review aur Review style\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap\">\n            Bulk\n          </button>\n          <button onclick=\"backupToGithubNow()\" title=\"Abhi GitHub me auto-backup chalao\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap\">\n            Auto-backup\n          </button>\n          <button onclick=\"downloadCsv()\" title=\"Excel/Sheets ke liye CSV\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap\">\n            CSV\n          </button>\n          <button onclick=\"document.getElementById('restore-file').click()\" title=\"Backup file se cards wapas laao\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-rose-900/60 text-slate-200 rounded-lg text-xs font-semibold whitespace-nowrap\">\n            Restore\n          </button>\n          <input type=\"file\" id=\"restore-file\" accept=\".json,application/json\" class=\"hidden\" onchange=\"handleRestoreFile(this)\">\n          <select id=\"card-theme-select\" onchange=\"saveCardTheme(this)\" title=\"Print card ka rang (row me image button se download)\" class=\"px-2 py-1 bg-slate-800 text-slate-200 rounded-lg text-xs font-semibold\">\n            <option value=\"blue\">Card: Blue</option><option value=\"black\">Card: Black</option><option value=\"green\">Card: Green</option><option value=\"maroon\">Card: Maroon</option><option value=\"purple\">Card: Purple</option><option value=\"red\">Card: Red</option>\n          </select>\n        </div>\n      </div>\n    </div>\n\n    <!-- Main Admin Container -->\n    <main class=\"flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6\">\n\n      <!-- SEARCH / FILTER / SORT (list tabs only) -->\n      <div id=\"list-toolbar\" class=\"no-print mb-5 flex flex-col lg:flex-row gap-2 lg:items-center\">\n        <div class=\"relative flex-1\">\n          <i data-lucide=\"search\" class=\"w-4 h-4 absolute left-3 top-2.5 text-slate-500\"></i>\n          <input id=\"list-search\" type=\"search\" oninput=\"onListControl()\" placeholder=\"Search: card ID, shop ka naam, number, client...\"\n            class=\"w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500\">\n        </div>\n        <select id=\"list-filter\" onchange=\"onListControl()\" class=\"bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500\">\n          <option value=\"all\">Filter: Sab cards</option>\n          <option value=\"active\">Sirf activated</option>\n          <option value=\"pending\">Sirf pending (setup baaki)</option>\n          <option value=\"due7\">7 din check-in due</option>\n          <option value=\"zero\">0 taps wale</option>\n          <option value=\"stale\">15+ din se tap nahi</option>\n          <option value=\"unpaid\">Payment pending</option>\n        </select>\n        <select id=\"list-sort\" onchange=\"onListControl()\" class=\"bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500\">\n          <option value=\"id\">Sort: Card ID</option>\n          <option value=\"taps\">Zyada taps pehle</option>\n          <option value=\"recent\">Latest tap pehle</option>\n          <option value=\"stale\">Sabse purana tap pehle</option>\n        </select>\n        <span id=\"list-count\" class=\"text-[11px] text-slate-500 whitespace-nowrap\"></span>\n        <button type=\"button\" id=\"inactive-badge\" onclick=\"showInactive()\" class=\"hidden px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/40 hover:bg-amber-500/25 whitespace-nowrap\"></button>\n      </div>\n\n      <!-- TAB 1: REVIEW STANDEES (TAP SERIES ONLY) -->\n      <section id=\"tab-tags\" class=\"space-y-6\">\n        <div class=\"flex items-center justify-between\">\n          <div>\n            <h2 class=\"text-xl font-bold text-white\">Review Standees (TAP Series)</h2>\n            <p class=\"text-xs text-slate-400 mt-0.5\">Isolated list of <strong class=\"text-indigo-400\">TAP</strong> Google Review cards. Includes 1-click WhatsApp Welcome & 7-Day Check-in.</p>\n          </div>\n          <button onclick=\"setBatchDefaults('review'); switchTab('batch');\" class=\"px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-2\">\n            <i data-lucide=\"plus\" class=\"w-4 h-4\"></i>\n            <span>Add TAP Batch</span>\n          </button>\n        </div>\n\n        <div class=\"bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl\">\n          <div class=\"overflow-x-auto\">\n            <table class=\"w-full text-left text-xs\">\n              <thead class=\"bg-slate-950/80 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800\">\n                <tr>\n                  <th class=\"py-3 px-4\">Card ID</th>\n                  <th class=\"py-3 px-4\">Business & Category</th>\n                  <th class=\"py-3 px-4\">Smart Reviews (Click to Toggle)</th>\n                  <th class=\"py-3 px-4\">Secret PIN</th>\n                  <th class=\"py-3 px-4 text-center\">Taps</th>\n                  <th class=\"py-3 px-4 text-right\">Actions & WhatsApp</th>\n                </tr>\n              </thead>\n              <tbody id=\"tags-table-body\" class=\"divide-y divide-slate-800/60 font-mono\">\n                <!-- Injected via JS -->\n              </tbody>\n            </table>\n          </div>\n        </div>\n      </section>\n\n      <!-- TAB 2: CONNECT HUB 3-IN-1 CARDS (HUB SERIES ONLY) -->\n      <section id=\"tab-hub-tags\" class=\"hidden space-y-6\">\n        <div class=\"flex items-center justify-between\">\n          <div>\n            <h2 class=\"text-xl font-bold text-sky-300\">Connect With Us 3-in-1 Cards (HUB Series)</h2>\n            <p class=\"text-xs text-slate-400 mt-0.5\">Isolated list of <strong class=\"text-sky-400\">HUB</strong> cards (Google Review + WhatsApp + Instagram 3-in-1 front design).</p>\n          </div>\n          <button onclick=\"setBatchDefaults('hub'); switchTab('batch');\" class=\"px-3.5 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold flex items-center gap-2\">\n            <i data-lucide=\"plus\" class=\"w-4 h-4\"></i>\n            <span>Add HUB Batch</span>\n          </button>\n        </div>\n\n        <div class=\"bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl\">\n          <div class=\"overflow-x-auto\">\n            <table class=\"w-full text-left text-xs\">\n              <thead class=\"bg-slate-950/80 text-sky-400/80 font-bold uppercase tracking-wider border-b border-slate-800\">\n                <tr>\n                  <th class=\"py-3 px-4\">Card ID</th>\n                  <th class=\"py-3 px-4\">Business & Category</th>\n                  <th class=\"py-3 px-4\">Smart Reviews (Click to Toggle)</th>\n                  <th class=\"py-3 px-4\">Secret PIN</th>\n                  <th class=\"py-3 px-4 text-center\">Taps</th>\n                  <th class=\"py-3 px-4 text-right\">Actions & WhatsApp</th>\n                </tr>\n              </thead>\n              <tbody id=\"hub-table-body\" class=\"divide-y divide-slate-800/60 font-mono\">\n                <!-- Injected via JS -->\n              </tbody>\n            </table>\n          </div>\n        </div>\n      </section>\n\n      <!-- TAB: ALL-IN-ONE BLUE CARDS (ONE SERIES ONLY) -->\n      <section id=\"tab-one-tags\" class=\"hidden space-y-6\">\n        <div class=\"flex items-center justify-between\">\n          <div>\n            <h2 class=\"text-xl font-bold text-yellow-300\">All-in-One Cards (ONE Series)</h2>\n            <p class=\"text-xs text-slate-400 mt-0.5\">Blue \"Connect With Us\" card: har card ka apna <strong class=\"text-yellow-400\">ONE</strong> ID, apna link, apna naam aur apna PIN. Review + WhatsApp + Instagram + Call + Map ek page par.</p>\n          </div>\n          <button onclick=\"setBatchDefaults('one'); switchTab('batch');\" class=\"px-3.5 py-2 bg-yellow-500 hover:bg-yellow-400 text-slate-900 rounded-xl text-xs font-bold flex items-center gap-2\">\n            <i data-lucide=\"plus\" class=\"w-4 h-4\"></i>\n            <span>Add ONE Batch</span>\n          </button>\n        </div>\n\n        <div class=\"bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl\">\n          <div class=\"overflow-x-auto\">\n            <table class=\"w-full text-left text-xs\">\n              <thead class=\"bg-slate-950/80 text-yellow-400/80 font-bold uppercase tracking-wider border-b border-slate-800\">\n                <tr>\n                  <th class=\"py-3 px-4\">Card ID</th>\n                  <th class=\"py-3 px-4\">Business & Category</th>\n                  <th class=\"py-3 px-4\">Smart Reviews (Click to Toggle)</th>\n                  <th class=\"py-3 px-4\">Secret PIN</th>\n                  <th class=\"py-3 px-4 text-center\">Taps</th>\n                  <th class=\"py-3 px-4 text-right\">Actions & WhatsApp</th>\n                </tr>\n              </thead>\n              <tbody id=\"one-table-body\" class=\"divide-y divide-slate-800/60 font-mono\">\n              </tbody>\n            </table>\n          </div>\n        </div>\n      </section>\n\n      <!-- TAB 3: MENU TILES (MNU SERIES ONLY) -->\n      <section id=\"tab-menu-tags\" class=\"hidden space-y-6\">\n        <div class=\"flex items-center justify-between\">\n          <div>\n            <h2 class=\"text-xl font-bold text-amber-300\">Digital Menu Tiles (MNU Series)</h2>\n            <p class=\"text-xs text-slate-400 mt-0.5\">Direct PDF / Zomato / Swiggy menu tiles for dining tables.</p>\n          </div>\n          <button onclick=\"setBatchDefaults('menu'); switchTab('batch');\" class=\"px-3.5 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold flex items-center gap-2\">\n            <i data-lucide=\"plus\" class=\"w-4 h-4\"></i>\n            <span>Add MNU Batch</span>\n          </button>\n        </div>\n\n        <div class=\"bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl\">\n          <div class=\"overflow-x-auto\">\n            <table class=\"w-full text-left text-xs\">\n              <thead class=\"bg-slate-950/80 text-amber-400/80 font-bold uppercase tracking-wider border-b border-slate-800\">\n                <tr>\n                  <th class=\"py-3 px-4\">Unique ID</th>\n                  <th class=\"py-3 px-4\">Card Label</th>\n                  <th class=\"py-3 px-4\">Menu PDF / URL</th>\n                  <th class=\"py-3 px-4\">PIN</th>\n                  <th class=\"py-3 px-4 text-center\">Scans</th>\n                  <th class=\"py-3 px-4 text-right\">Actions</th>\n                </tr>\n              </thead>\n              <tbody id=\"menu-table-body\" class=\"divide-y divide-slate-800/60 font-mono\">\n                <!-- Injected via JS -->\n              </tbody>\n            </table>\n          </div>\n        </div>\n      </section>\n\n      <!-- TAB 3B: SAFETAG (SAF SERIES ONLY) -->\n      <section id=\"tab-saf-tags\" class=\"hidden space-y-6\">\n        <div class=\"flex items-center justify-between\">\n          <div>\n            <h2 class=\"text-xl font-bold text-orange-300\">TapSpot SafeTag (SAF Series)</h2>\n            <p class=\"text-xs text-slate-400 mt-0.5\">Privacy-protected Bike, Car, Helmet & Keychain alert tags.</p>\n          </div>\n          <button onclick=\"setBatchDefaults('saf'); switchTab('batch');\" class=\"px-3.5 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-bold flex items-center gap-2\">\n            <i data-lucide=\"plus\" class=\"w-4 h-4\"></i>\n            <span>Add SAF Batch</span>\n          </button>\n        </div>\n\n        <div class=\"bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl\">\n          <div class=\"overflow-x-auto\">\n            <table class=\"w-full text-left text-xs\">\n              <thead class=\"bg-slate-950/80 text-orange-400/80 font-bold uppercase tracking-wider border-b border-slate-800\">\n                <tr>\n                  <th class=\"py-3 px-4\">Tag ID</th>\n                  <th class=\"py-3 px-4\">Vehicle / Item</th>\n                  <th class=\"py-3 px-4\">WhatsApp Alert</th>\n                  <th class=\"py-3 px-4\">Secret PIN</th>\n                  <th class=\"py-3 px-4 text-center\">Scans</th>\n                  <th class=\"py-3 px-4 text-right\">Actions</th>\n                </tr>\n              </thead>\n              <tbody id=\"saf-table-body\" class=\"divide-y divide-slate-800/60 font-mono\">\n              </tbody>\n            </table>\n          </div>\n        </div>\n      </section>\n\n      <!-- TAB 4: BATCH GENERATOR & PRINT -->\n      <section id=\"tab-batch\" class=\"hidden space-y-6\">\n        <div class=\"no-print bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5\">\n          <div class=\"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800\">\n            <div>\n              <span class=\"text-xs font-bold uppercase text-indigo-400 tracking-wider\">Fast Production (Strictly Isolated Batches)</span>\n              <h3 class=\"text-xl font-black text-white mt-0.5\">Batch Generator & Print Sheets</h3>\n              <p class=\"text-xs text-slate-400 mt-1\">Select card type below to generate and preview only that series (no mixing).</p>\n            </div>\n            <div class=\"flex items-center gap-2\">\n              <select id=\"gen-type\" onchange=\"handleGenTypeChange(this.value)\" class=\"bg-slate-950 border border-indigo-500/50 rounded-xl px-3 py-1.5 text-xs font-bold text-white focus:outline-none\">\n                <option value=\"review\">Review Standees (TAP)</option>\n                <option value=\"hub\">Connect Hub 3-in-1 (HUB)</option>\n                <option value=\"one\">All-in-One Blue Card (ONE)</option>\n                <option value=\"menu\">Digital Menu Tiles (MNU)</option>\n                <option value=\"saf\">SafeTag Parking & Keys (SAF)</option>\n              </select>\n            </div>\n          </div>\n\n          <form onsubmit=\"handleBatchGenerate(event)\" class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4\">\n            <div>\n              <label class=\"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1\">Prefix</label>\n              <input type=\"text\" id=\"gen-prefix\" value=\"TAP\" readonly class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono font-bold text-indigo-300 uppercase focus:outline-none\">\n            </div>\n            <div>\n              <label class=\"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1\">Start Number</label>\n              <input type=\"number\" id=\"gen-start\" value=\"1\" min=\"1\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500\">\n            </div>\n            <div>\n              <label class=\"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1\">Quantity</label>\n              <input type=\"number\" id=\"gen-qty\" value=\"20\" min=\"1\" max=\"200\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono font-bold text-indigo-300 focus:outline-none focus:border-indigo-500\">\n            </div>\n            <div class=\"flex items-end\">\n              <button type=\"submit\" class=\"w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2\">\n                <i data-lucide=\"sparkles\" class=\"w-4 h-4\"></i>\n                <span>Generate Batch</span>\n              </button>\n            </div>\n          </form>\n\n          <!-- PRINT CUSTOMIZATION: BLACK/WHITE THEME + CUSTOM TEXT -->\n          <div class=\"pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4\">\n            <div>\n              <label class=\"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1\">Card Theme (Print Color)</label>\n              <select id=\"print-theme\" onchange=\"renderStandees()\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-indigo-500\">\n                <option value=\"white\">White Card (Clean Light)</option>\n                <option value=\"black\">Black Card (Dark Luxury)</option>\n              </select>\n            </div>\n            <div>\n              <label class=\"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1\">Custom Text on Card (Optional)</label>\n              <input type=\"text\" id=\"print-custom-text\" oninput=\"renderStandees()\" placeholder=\"e.g. Powered by TapSpot or Shop Name\"\n                class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500\">\n            </div>\n          </div>\n        </div>\n\n        <div id=\"print-area\" class=\"space-y-4\">\n          <div class=\"no-print flex items-center justify-between\">\n            <h4 class=\"text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2\">\n              <i data-lucide=\"layout-grid\" class=\"w-4 h-4 text-indigo-400\"></i>\n              <span id=\"print-sheet-label\">Print Sheet: Review Standees (TAP)</span>\n            </h4>\n            <span class=\"text-xs text-slate-500\">Print on <strong>A4</strong> at <strong>100% Scale</strong></span>\n          </div>\n\n          <div class=\"no-print flex flex-wrap items-center gap-2 p-3 bg-slate-900 border border-slate-800 rounded-2xl\">\n            <span class=\"text-[11px] font-bold uppercase tracking-wider text-slate-400\">Select to print:</span>\n            <button type=\"button\" onclick=\"selectAllPrint()\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold\">Select all</button>\n            <button type=\"button\" onclick=\"clearPrintSel()\" class=\"px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold\">Clear</button>\n            <button type=\"button\" onclick=\"printSelectedCards()\" class=\"px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold\">Print selected (<span id=\"print-sel-count\">0</span>)</button>\n            <span class=\"text-[11px] text-slate-500\">Har card ke upar \"Print\" tick karo. Upar ka Print Sheet button poori series nikalta hai.</span>\n          </div>\n\n          <div id=\"standees-grid\" class=\"w-full text-center\">\n            <!-- Standee Badges injected here -->\n          </div>\n        </div>\n      </section>\n\n      <!-- TAB 5: CUSTOM DESIGN + QR STUDIO -->\n      <section id=\"tab-qr-studio\" class=\"hidden space-y-6\">\n        <div class=\"no-print bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5\">\n          <div class=\"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800\">\n            <div>\n              <span class=\"text-xs font-bold uppercase text-pink-400 tracking-wider\">Your Own Canva / Photoshop Design</span>\n              <h3 class=\"text-xl font-black text-white mt-0.5\">Custom QR Studio</h3>\n              <p class=\"text-xs text-slate-400 mt-1\">Apna card design image upload karo aur uspe live QR code ki position & size set karke print nikaalo.</p>\n            </div>\n            <button type=\"button\" onclick=\"printQrStudio()\" class=\"px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-pink-600/20 transition\">\n              <i data-lucide=\"printer\" class=\"w-4 h-4\"></i>\n              <span>Print Custom Cards</span>\n            </button>\n          </div>\n\n          <div class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4\">\n            <div>\n              <label class=\"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1\">1. Upload Your Design Image</label>\n              <input type=\"file\" id=\"qr-bg-upload\" accept=\"image/*\" onchange=\"handleQrBgUpload(event)\"\n                class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-300 file:mr-3 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-pink-600 file:text-white hover:file:bg-pink-500\">\n            </div>\n            <div>\n              <label class=\"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1\">2. Series & Number Range (No Mix)</label>\n              <div class=\"flex items-center gap-2\">\n                <select id=\"qr-studio-series\" onchange=\"renderQrStudio()\" class=\"flex-1 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs font-bold text-white focus:outline-none focus:border-pink-500\">\n                  <option value=\"review\">TAP Series</option>\n                  <option value=\"hub\">HUB Series</option>\n                  <option value=\"one\">ONE Series</option>\n                  <option value=\"menu\">MNU Series</option>\n                  <option value=\"saf\">SAF Series</option>\n                </select>\n                <input type=\"number\" id=\"qr-range-start\" min=\"1\" placeholder=\"From\" oninput=\"renderQrStudio()\" title=\"Start number (e.g. 16)\"\n                  class=\"w-16 bg-slate-950 border border-slate-700 rounded-xl px-2 py-2 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-pink-500\">\n                <input type=\"number\" id=\"qr-range-end\" min=\"1\" placeholder=\"To\" oninput=\"renderQrStudio()\" title=\"End number (e.g. 25)\"\n                  class=\"w-16 bg-slate-950 border border-slate-700 rounded-xl px-2 py-2 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-pink-500\">\n              </div>\n            </div>\n            <div>\n              <label class=\"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1\">3. QR Color & ID Label</label>\n              <div class=\"flex items-center gap-2\">\n                <select id=\"qr-studio-color\" onchange=\"renderQrStudio()\" class=\"flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none\">\n                  <option value=\"dark\">Black QR (White Box)</option>\n                  <option value=\"dark-transparent\">Black QR (Transparent)</option>\n                  <option value=\"white-transparent\">White QR (Transparent)</option>\n                </select>\n                <label class=\"flex items-center gap-1.5 text-xs text-slate-300 bg-slate-950 border border-slate-700 px-2.5 py-2 rounded-xl cursor-pointer\">\n                  <input type=\"checkbox\" id=\"qr-show-id\" checked onchange=\"renderQrStudio()\" class=\"accent-pink-500\">\n                  <span>ID</span>\n                </label>\n              </div>\n            </div>\n          </div>\n\n          <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2\">\n            <div>\n              <div class=\"flex justify-between text-[11px] font-bold text-slate-400 mb-1\">\n                <span>Left / Right (X)</span>\n                <span id=\"qr-val-x\" class=\"text-pink-400 font-mono\">62%</span>\n              </div>\n              <input type=\"range\" id=\"qr-pos-x\" min=\"5\" max=\"90\" value=\"62\" oninput=\"renderQrStudio()\" class=\"w-full accent-pink-500\">\n            </div>\n            <div>\n              <div class=\"flex justify-between text-[11px] font-bold text-slate-400 mb-1\">\n                <span>Top / Bottom (Y)</span>\n                <span id=\"qr-val-y\" class=\"text-pink-400 font-mono\">54%</span>\n              </div>\n              <input type=\"range\" id=\"qr-pos-y\" min=\"5\" max=\"90\" value=\"54\" oninput=\"renderQrStudio()\" class=\"w-full accent-pink-500\">\n            </div>\n            <div>\n              <div class=\"flex justify-between text-[11px] font-bold text-slate-400 mb-1\">\n                <span>QR Size</span>\n                <span id=\"qr-val-size\" class=\"text-pink-400 font-mono\">105px</span>\n              </div>\n              <input type=\"range\" id=\"qr-size\" min=\"60\" max=\"170\" value=\"105\" oninput=\"renderQrStudio()\" class=\"w-full accent-pink-500\">\n            </div>\n          </div>\n        </div>\n\n        <div id=\"qr-studio-print-area\" class=\"space-y-4\">\n          <div class=\"no-print flex items-center justify-between\">\n            <h4 class=\"text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2\">\n              <i data-lucide=\"image\" class=\"w-4 h-4 text-pink-400\"></i>\n              <span>Custom Design Preview (2 Cards per A4 Page)</span>\n            </h4>\n            <span class=\"text-xs text-slate-500\">Print on <strong>A4</strong> at <strong>100% Scale</strong></span>\n          </div>\n\n          <div id=\"qr-studio-grid\" class=\"w-full text-center\">\n            <!-- Custom QR Cards injected here -->\n          </div>\n        </div>\n      </section>\n\n      <!-- TAB: RESELLERS -->\n      <section id=\"tab-partner\" class=\"hidden space-y-6\">\n        <div class=\"no-print rounded-3xl p-6 shadow-xl border border-amber-500/30\" style=\"background:linear-gradient(135deg,#2b1a06,#1a1308 55%,#0f172a)\">\n          <div class=\"flex items-center gap-3\">\n            <div class=\"text-4xl leading-none\">&#128591;</div>\n            <div class=\"min-w-0\">\n              <div class=\"text-[10px] uppercase tracking-widest font-bold text-amber-300\">Our business partner</div>\n              <h2 id=\"pt-title\" class=\"text-lg font-bold text-white truncate\">Shri Sanwariya Seth ji</h2>\n              <p id=\"pt-place\" class=\"text-xs text-amber-200/70 truncate\"></p>\n            </div>\n            <div class=\"ml-auto text-right\"><div id=\"pt-pct\" class=\"text-3xl font-black text-amber-300\">5%</div><div class=\"text-[10px] text-amber-200/70\">of every sale</div></div>\n          </div>\n          <div class=\"mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center\">\n            <div class=\"bg-slate-950/60 border border-slate-800 rounded-2xl p-3\"><div class=\"text-[10px] uppercase font-bold text-slate-400\">Sales counted</div><div id=\"pt-sales\" class=\"text-sm font-bold text-white mt-1\">-</div><div id=\"pt-cnt\" class=\"text-[10px] text-slate-500\"></div></div>\n            <div class=\"bg-slate-950/60 border border-slate-800 rounded-2xl p-3\"><div class=\"text-[10px] uppercase font-bold text-slate-400\">Partner share</div><div id=\"pt-share\" class=\"text-sm font-bold text-amber-300 mt-1\">-</div></div>\n            <div class=\"bg-slate-950/60 border border-slate-800 rounded-2xl p-3\"><div class=\"text-[10px] uppercase font-bold text-slate-400\">Given so far</div><div id=\"pt-paid\" class=\"text-sm font-bold text-emerald-400 mt-1\">-</div></div>\n            <div class=\"bg-slate-950/60 border border-slate-800 rounded-2xl p-3\"><div class=\"text-[10px] uppercase font-bold text-slate-400\">Still to give</div><div id=\"pt-bal\" class=\"text-sm font-bold text-rose-300 mt-1\">-</div></div>\n          </div>\n          <p id=\"pt-msg\" class=\"text-xs mt-3 hidden\"></p>\n        </div>\n        <div class=\"no-print grid grid-cols-1 lg:grid-cols-2 gap-6\">\n          <div class=\"bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-3\">\n            <h3 class=\"text-sm font-bold text-white\">Settings</h3>\n            <p class=\"text-[11px] text-slate-400\">The share is worked out from the <b>Amount</b> you enter for each card in Edit &rarr; Client details. Only you can see this page.</p>\n            <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-2\">\n              <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Name</label><input type=\"text\" id=\"pt-in-name\" maxlength=\"80\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white\"></div>\n              <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Temple / place</label><input type=\"text\" id=\"pt-in-place\" maxlength=\"80\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white\"></div>\n              <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Share (%)</label><input type=\"number\" id=\"pt-in-pct\" min=\"0\" max=\"100\" step=\"0.5\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white\"></div>\n              <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Count</label><select id=\"pt-in-basis\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white\"><option value=\"all\">All cards with an amount</option><option value=\"paid\">Only cards marked Paid</option></select></div>\n            </div>\n            <button type=\"button\" onclick=\"savePartnerSettings()\" class=\"px-4 py-2 bg-amber-600 hover:bg-amber-500 rounded-xl text-xs font-bold text-white\">Save settings</button>\n          </div>\n          <div class=\"bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-3\">\n            <h3 class=\"text-sm font-bold text-white\">Note what you gave</h3>\n            <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n              <input type=\"date\" id=\"pt-pay-date\" class=\"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white\">\n              <input type=\"number\" id=\"pt-pay-amt\" min=\"1\" step=\"1\" placeholder=\"Amount (Rs)\" class=\"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white\">\n              <input type=\"text\" id=\"pt-pay-note\" maxlength=\"120\" placeholder=\"Note (optional)\" class=\"bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white\">\n            </div>\n            <button type=\"button\" onclick=\"addPartnerPayment()\" class=\"px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-bold text-white\">Add to the list</button>\n            <div class=\"overflow-x-auto\"><table class=\"w-full text-left text-xs\"><thead><tr class=\"text-slate-500 uppercase text-[10px]\"><th class=\"py-1 pr-2\">Date</th><th class=\"py-1 pr-2\">Amount</th><th class=\"py-1 pr-2\">Note</th><th></th></tr></thead><tbody id=\"pt-paid-body\"></tbody></table></div>\n          </div>\n        </div>\n        <div class=\"no-print bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl\">\n          <h3 class=\"text-sm font-bold text-white mb-3\">Share on each card</h3>\n          <div class=\"overflow-x-auto\"><table class=\"w-full text-left text-xs\"><thead><tr class=\"text-slate-500 uppercase text-[10px]\"><th class=\"py-1 pr-2\">Card</th><th class=\"py-1 pr-2\">Client</th><th class=\"py-1 pr-2\">Sale</th><th class=\"py-1 pr-2\">Status</th><th class=\"py-1 text-right\">Partner share</th></tr></thead><tbody id=\"pt-cards-body\"></tbody></table></div>\n        </div>\n      </section>\n      <section id=\"tab-resellers\" class=\"hidden space-y-6\">\n        <div class=\"no-print bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4\">\n          <div>\n            <h2 class=\"text-base font-bold text-white\">Resellers</h2>\n            <p class=\"text-xs text-slate-400 mt-1\">Resellers log in at <span class=\"font-mono text-slate-300\">?reseller=1</span>. They can set up only the cards you assign to them and never see the PIN. After \"Hand over\", the shop gets a new PIN and the reseller loses access.</p>\n          </div>\n          <form onsubmit=\"rsAdmCreate(event)\" class=\"grid grid-cols-1 sm:grid-cols-4 gap-2 items-end\">\n            <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Reseller ID</label><input type=\"text\" id=\"rsa-id\" maxlength=\"16\" placeholder=\"R001\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono uppercase\"></div>\n            <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Name</label><input type=\"text\" id=\"rsa-name\" maxlength=\"60\" placeholder=\"Reseller name\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500\"></div>\n            <div><label class=\"block text-[11px] font-bold text-slate-400 uppercase mb-1\">Password (min 10)</label><input type=\"text\" id=\"rsa-pw\" maxlength=\"100\" autocomplete=\"off\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono\"></div>\n            <div class=\"flex gap-2\"><button type=\"button\" onclick=\"rsAdmGen('rsa-pw')\" class=\"px-3 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold text-slate-200\">Generate</button><button type=\"submit\" class=\"flex-1 px-3 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold text-white\">Create</button></div>\n          </form>\n          <div class=\"flex flex-wrap items-center gap-2\"><button type=\"button\" onclick=\"rsAdmTestAlert()\" class=\"px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-[11px] font-bold text-slate-200\">Send test alert</button><span class=\"text-[11px] text-slate-500\">You get a Telegram / email alert when a reseller changes a UPI ID, hands over a card, or gets locked out.</span></div>\n          <p id=\"rsa-msg\" class=\"hidden text-xs\"></p>\n          <div class=\"overflow-x-auto\"><table class=\"w-full text-xs text-left\">\n            <thead><tr class=\"text-slate-500 uppercase text-[10px]\"><th class=\"py-2 pr-3\">ID</th><th class=\"py-2 pr-3\">Name</th><th class=\"py-2 pr-3\">Cards</th><th class=\"py-2 pr-3\">Handed over</th><th class=\"py-2 pr-3\">Status</th><th class=\"py-2 pr-3\">Sees PIN</th><th class=\"py-2 text-right\">Actions</th></tr></thead>\n            <tbody id=\"rsa-body\" class=\"divide-y divide-slate-800\"></tbody>\n          </table></div>\n        </div>\n      </section>\n\n      <!-- TAB 6: PUBLIC WEBSITE EDITOR -->\n      <section id=\"tab-site-editor\" class=\"hidden space-y-6\">\n        <div class=\"no-print bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5\">\n          <div class=\"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800\">\n            <div>\n              <span class=\"text-xs font-bold uppercase text-amber-400 tracking-wider\">No-Code Live Editor</span>\n              <h3 class=\"text-xl font-black text-white mt-0.5\">Public Website Editor</h3>\n              <p class=\"text-xs text-slate-400 mt-1\">Yahan se bina code khole apni public website ki photo, heading, offer aur prices directly change karo.</p>\n            </div>\n            <div class=\"flex items-center gap-2\">\n              <button type=\"button\" onclick=\"previewPublicHomeFromAdmin()\" class=\"px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold\">\n                Preview Site\n              </button>\n              <button type=\"button\" onclick=\"resetSiteConfig()\" class=\"px-3.5 py-2 bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold\">\n                Reset Default\n              </button>\n            </div>\n          </div>\n\n          <form onsubmit=\"saveSiteConfig(event)\" class=\"space-y-4\">\n            <div class=\"p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between gap-3\">\n              <div>\n                <div class=\"text-xs font-bold text-white\">Review style (default for all cards)</div>\n                <div class=\"text-[10px] text-slate-400\">AI: customer picks a star, AI writes 1 review + \"Change\". Same look: same screen but text from your 65k combos (free, no AI). Old: 5 chips</div>\n              </div>\n              <select id=\"se-review-style\" class=\"bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white\">\n                <option value=\"ai\">AI (1 review + Change)</option>\n                <option value=\"combo\">Same look, my 65k reviews (free)</option>\n                <option value=\"classic\">Old (5 chips)</option>\n              </select>\n            </div>\n            <div class=\"p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between gap-3\">\n              <div>\n                <div class=\"text-xs font-bold text-white\">Festival theme (all cards)</div>\n                <div class=\"text-[10px] text-slate-400\">Shows a festive background, greeting and colour on every customer page until the date you set. Choose Auto to follow the calendar (starts 5 days before each festival, ends the day after it). Choose Off to stop.</div>\n                <div id=\"se-festival-note\" class=\"text-[10px] text-amber-300 mt-1\"></div>\n              </div>\n              <div class=\"flex flex-col gap-1.5 items-end\">\n                <select id=\"se-festival\" class=\"bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white\"><option value=\"\">Off</option><option value=\"auto\">Auto (follow the calendar)</option></select>\n                <input type=\"date\" id=\"se-festival-until\" title=\"Until (optional)\" class=\"bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white\">\n              </div>\n            </div>\n            <div class=\"p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between gap-3\">\n              <div>\n                <div class=\"text-xs font-bold text-white\">Star picker in AI style (default for all cards)</div>\n                <div class=\"text-[10px] text-slate-400\">Need a different setting for one card? Change \"Star picker mode\" in its Edit window</div>\n              </div>\n              <select id=\"se-star-default\" class=\"bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white\">\n                <option value=\"pre5\">5 stars pre-selected</option>\n                <option value=\"empty\">Empty stars (customer picks)</option>\n              </select>\n            </div>\n            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4\">\n              <div>\n                <label class=\"block text-[11px] font-bold uppercase text-slate-400 mb-1\">Hero Badge Text</label>\n                <input type=\"text\" id=\"se-hero-badge\" placeholder=\"NTAG213 NFC + Dynamic QR • Built in Jaipur\"\n                  class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n              </div>\n              <div>\n                <label class=\"block text-[11px] font-bold uppercase text-slate-400 mb-1\">WhatsApp Order Number (with 91)</label>\n                <input type=\"text\" id=\"se-whatsapp\" placeholder=\"917665219980\"\n                  class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400\">\n              </div>\n            </div>\n\n            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4\">\n              <div>\n                <label class=\"block text-[11px] font-bold uppercase text-slate-400 mb-1\">Main Headline</label>\n                <input type=\"text\" id=\"se-hero-title\" placeholder=\"More Google reviews, one tap at a time.\"\n                  class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n              </div>\n              <div>\n                <label class=\"block text-[11px] font-bold uppercase text-slate-400 mb-1\">Hero Sub-text</label>\n                <input type=\"text\" id=\"se-hero-sub\" placeholder=\"Keep TapSpot on your counter...\"\n                  class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n              </div>\n            </div>\n\n            <!-- Hero Photo Upload -->\n            <div class=\"p-4 bg-slate-950/60 border border-slate-800 rounded-2xl space-y-2.5\">\n              <label class=\"block text-[11px] font-bold uppercase text-amber-400\">Hero Photo (Gallery / Camera se upload karo ya URL daalo)</label>\n              <div class=\"flex flex-wrap items-center gap-3\">\n                <input type=\"file\" id=\"se-hero-file\" accept=\"image/png,image/jpeg,image/webp\" onchange=\"handleSiteHeroUpload(event)\"\n                  class=\"flex-1 min-w-[200px] bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-300 file:mr-3 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-amber-400 file:text-slate-950\">\n                <img id=\"se-hero-preview\" src=\"\" alt=\"\" class=\"hidden w-16 h-12 rounded-lg object-cover border border-amber-400/40\">\n                <button type=\"button\" id=\"se-hero-clear\" onclick=\"clearSiteHeroImg()\" class=\"hidden px-2.5 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold\">Remove</button>\n              </div>\n              <input type=\"text\" id=\"se-hero-url\" placeholder=\"Ya direct image URL paste karo: https://...\"\n                class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400\">\n            </div>\n\n            <!-- Demo card + Gallery + Video -->\n            <div class=\"p-4 bg-slate-950/60 border border-slate-800 rounded-2xl space-y-3\">\n              <div class=\"text-[11px] font-bold uppercase text-amber-400\">Demo Card QR (landing page par)</div>\n              <input type=\"text\" id=\"se-demo-id\" maxlength=\"24\" placeholder=\"TAP001  (khali chhodo = demo QR chhupa do)\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400\">\n              <p class=\"text-[10px] text-slate-500\">Landing page par is card ka QR dikhega. Jo bhi scan karega, wo asli card page dekhega (aur us card ke taps badhenge).</p>\n            </div>\n\n            <div class=\"p-4 bg-slate-950/60 border border-slate-800 rounded-2xl space-y-3\">\n              <div class=\"text-[11px] font-bold uppercase text-amber-400\">Gallery (3 photos) &amp; Video</div>\n              <div class=\"grid grid-cols-1 md:grid-cols-2 gap-3\">\n                <input type=\"text\" id=\"se-gal-title\" maxlength=\"60\" placeholder=\"Heading (default: See TapSpot In Action)\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n                <input type=\"text\" id=\"se-gal-sub\" maxlength=\"120\" placeholder=\"Chhoti line (optional)\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n              </div>\n              <div class=\"p-3 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2\">\n                <div class=\"flex flex-wrap items-center gap-2\">\n                  <span class=\"text-[10px] font-bold text-slate-400 uppercase w-14\">Photo 1</span>\n                  <input type=\"file\" id=\"se-gal1-file\" accept=\"image/png,image/jpeg,image/webp\" onchange=\"handleGalUpload(1,event)\"\n                    class=\"flex-1 min-w-[160px] bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-300 file:mr-3 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-amber-400 file:text-slate-950\">\n                  <img id=\"se-gal1-preview\" src=\"\" alt=\"\" class=\"hidden w-12 h-12 rounded-lg object-cover border border-amber-400/40\">\n                  <button type=\"button\" id=\"se-gal1-clear\" onclick=\"clearGal(1)\" class=\"hidden px-2.5 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold\">Remove</button>\n                </div>\n                <input type=\"text\" id=\"se-gal1-url\" placeholder=\"Ya image URL paste karo: https://...\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400\">\n                <input type=\"text\" id=\"se-gal1-cap\" maxlength=\"60\" placeholder=\"Caption (optional)\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n              </div>\n              <div class=\"p-3 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2\">\n                <div class=\"flex flex-wrap items-center gap-2\">\n                  <span class=\"text-[10px] font-bold text-slate-400 uppercase w-14\">Photo 2</span>\n                  <input type=\"file\" id=\"se-gal2-file\" accept=\"image/png,image/jpeg,image/webp\" onchange=\"handleGalUpload(2,event)\"\n                    class=\"flex-1 min-w-[160px] bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-300 file:mr-3 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-amber-400 file:text-slate-950\">\n                  <img id=\"se-gal2-preview\" src=\"\" alt=\"\" class=\"hidden w-12 h-12 rounded-lg object-cover border border-amber-400/40\">\n                  <button type=\"button\" id=\"se-gal2-clear\" onclick=\"clearGal(2)\" class=\"hidden px-2.5 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold\">Remove</button>\n                </div>\n                <input type=\"text\" id=\"se-gal2-url\" placeholder=\"Ya image URL paste karo: https://...\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400\">\n                <input type=\"text\" id=\"se-gal2-cap\" maxlength=\"60\" placeholder=\"Caption (optional)\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n              </div>\n              <div class=\"p-3 bg-slate-900/60 border border-slate-800 rounded-xl space-y-2\">\n                <div class=\"flex flex-wrap items-center gap-2\">\n                  <span class=\"text-[10px] font-bold text-slate-400 uppercase w-14\">Photo 3</span>\n                  <input type=\"file\" id=\"se-gal3-file\" accept=\"image/png,image/jpeg,image/webp\" onchange=\"handleGalUpload(3,event)\"\n                    class=\"flex-1 min-w-[160px] bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-300 file:mr-3 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-amber-400 file:text-slate-950\">\n                  <img id=\"se-gal3-preview\" src=\"\" alt=\"\" class=\"hidden w-12 h-12 rounded-lg object-cover border border-amber-400/40\">\n                  <button type=\"button\" id=\"se-gal3-clear\" onclick=\"clearGal(3)\" class=\"hidden px-2.5 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold\">Remove</button>\n                </div>\n                <input type=\"text\" id=\"se-gal3-url\" placeholder=\"Ya image URL paste karo: https://...\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400\">\n                <input type=\"text\" id=\"se-gal3-cap\" maxlength=\"60\" placeholder=\"Caption (optional)\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n              </div>\n              <input type=\"text\" id=\"se-gal-video\" placeholder=\"Video link: YouTube / Google Drive / .mp4 link\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400\">\n              <p class=\"text-[10px] text-slate-500\">Video seedha upload nahi hota (site free database par chalti hai, wahan badi file nahi aati). YouTube par Unlisted upload karke uska link yahan daalo. Photo aur video kuch na ho to ye section site par dikhta hi nahi.</p>\n            </div>\n\n            <!-- Offer Section -->\n            <div class=\"grid grid-cols-1 md:grid-cols-2 gap-4\">\n              <div>\n                <label class=\"block text-[11px] font-bold uppercase text-slate-400 mb-1\">Special Offer Heading</label>\n                <input type=\"text\" id=\"se-offer-title\" placeholder=\"Story Bonus: 1 Free SafeTag\"\n                  class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n              </div>\n              <div>\n                <label class=\"block text-[11px] font-bold uppercase text-slate-400 mb-1\">Special Offer Description</label>\n                <input type=\"text\" id=\"se-offer-desc\" placeholder=\"Post a 15-second Instagram story...\"\n                  class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400\">\n              </div>\n            </div>\n\n            <!-- Card & Bundle Prices -->\n            <div class=\"p-4 bg-slate-950/60 border border-slate-800 rounded-2xl space-y-3\">\n              <div class=\"text-[11px] font-bold uppercase text-amber-400\">Card &amp; Bundle Prices (Rs)</div>\n              <div class=\"grid grid-cols-2 sm:grid-cols-4 gap-3\">\n                <div>\n                  <label class=\"block text-[10px] text-slate-400 mb-1\">Review Card</label>\n                  <input type=\"number\" id=\"se-p-review\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white\">\n                </div>\n                <div>\n                  <label class=\"block text-[10px] text-slate-400 mb-1\">Connect Hub</label>\n                  <input type=\"number\" id=\"se-p-hub\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white\">\n                </div>\n                <div>\n                  <label class=\"block text-[10px] text-slate-400 mb-1\">Menu Card</label>\n                  <input type=\"number\" id=\"se-p-menu\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white\">\n                </div>\n                <div>\n                  <label class=\"block text-[10px] text-slate-400 mb-1\">SafeTag</label>\n                  <input type=\"number\" id=\"se-p-safetag\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white\">\n                </div>\n              </div>\n              <div class=\"grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1\">\n                <div>\n                  <label class=\"block text-[10px] text-slate-400 mb-1\">1-Card Pack</label>\n                  <input type=\"number\" id=\"se-b-1\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white\">\n                </div>\n                <div>\n                  <label class=\"block text-[10px] text-slate-400 mb-1\">2-Card Pack</label>\n                  <input type=\"number\" id=\"se-b-2\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white\">\n                </div>\n                <div>\n                  <label class=\"block text-[10px] text-slate-400 mb-1\">3-Card Pack</label>\n                  <input type=\"number\" id=\"se-b-3\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white\">\n                </div>\n                <div>\n                  <label class=\"block text-[10px] text-slate-400 mb-1\">5-Card Pack</label>\n                  <input type=\"number\" id=\"se-b-5\" class=\"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-white\">\n                </div>\n              </div>\n            </div>\n\n            <button type=\"submit\" class=\"w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 rounded-xl text-xs font-black shadow-lg transition flex items-center justify-center gap-2\">\n              <i data-lucide=\"save\" class=\"w-4 h-4\"></i>\n              <span>Save Website Changes (Live Instantly)</span>\n            </button>\n          </form>\n        </div>\n      </section>\n\n    </main>\n  </div>\n<div id=\"modal-edit\" class=\"fixed inset-0 bg-black/80 backdrop-blur-sm z-50 hidden flex items-center justify-center p-4\">\n    <div class=\"bg-slate-900 border border-slate-800 rounded-3xl max-w-sm w-full p-6 text-white shadow-2xl relative max-h-[90vh] overflow-y-auto\">\n      <button onclick=\"closeEditModal()\" class=\"absolute top-4 right-4 text-slate-400 hover:text-white\">\n        <i data-lucide=\"x\" class=\"w-5 h-5\"></i>\n      </button>\n\n      <div class=\"mb-4\">\n        <div class=\"flex items-center justify-between pr-7\">\n          <span id=\"edit-modal-id\" class=\"px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded font-mono text-xs font-bold\">TAP001</span>\n          <div class=\"flex items-center gap-1.5\">\n            <span id=\"edit-modal-taps\" class=\"px-2 py-0.5 bg-emerald-500/15 text-emerald-300 rounded text-[11px] font-bold\">0 Taps</span>\n            <button type=\"button\" onclick=\"resetCardTaps()\" class=\"px-2 py-0.5 bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 rounded text-[10px] font-bold transition\" title=\"Choose what to clear from this card\">Reset...</button>\n          </div>\n        </div>\n        <h4 class=\"text-base font-bold mt-2\">Edit Destinations & Plan</h4>\n      </div>\n      <div id=\"edit-tap-chart\" class=\"hidden mb-3\"></div>\n\n      <form onsubmit=\"handleEditSubmit(event)\" class=\"space-y-3\">\n        <!-- Admin Smart Reviews Feature Toggle -->\n        <div id=\"edit-group-ai\" class=\"p-3 bg-indigo-950/40 border border-indigo-500/30 rounded-xl flex items-center justify-between\">\n          <div>\n            <div class=\"text-xs font-bold text-white flex items-center gap-1.5\">\n              <i data-lucide=\"sparkles\" class=\"w-3.5 h-3.5 text-indigo-400\"></i>\n              <span>Smart Review Suggestions (Pro)</span>\n            </div>\n            <div class=\"text-[10px] text-slate-400\">Show 5 dynamic review chips (65,000+ combos)</div>\n          </div>\n          <input type=\"checkbox\" id=\"edit-input-ai\" class=\"w-4 h-4 accent-indigo-500 rounded cursor-pointer\">\n        </div>\n\n        <div id=\"edit-group-privategate\" class=\"p-3 border border-emerald-500/30 rounded-xl flex items-center justify-between\" style=\"background:rgba(2,44,34,0.3)\">\n          <div>\n            <div class=\"text-xs font-bold text-white flex items-center gap-1.5\">\n              <i data-lucide=\"shield-check\" class=\"w-3.5 h-3.5 text-emerald-400\"></i>\n              <span>1–3★ Private Feedback (Paid)</span>\n            </div>\n            <div class=\"text-[10px] text-slate-400\">ON: 1–3 star par auto review yahin submit hoke aap &amp; merchant ke paas jayega</div>\n          </div>\n          <input type=\"checkbox\" id=\"edit-input-privategate\" class=\"w-4 h-4 accent-emerald-500 rounded cursor-pointer\">\n        </div>\n\n        <div id=\"edit-group-reviewstyle\" class=\"p-3 bg-slate-950/40 border border-slate-700 rounded-xl flex items-center justify-between gap-3\">\n          <div>\n            <div class=\"text-xs font-bold text-white\">Review style</div>\n            <div class=\"text-[10px] text-slate-400\">AI = 1 review written by AI + Change button. Old = 5 chips (65,000+ combos)</div>\n          </div>\n          <select id=\"edit-input-reviewstyle\" class=\"bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white\">\n            <option value=\"\">Site default</option>\n            <option value=\"ai\">AI (1 review + Change)</option>\n            <option value=\"combo\">Same look, my 65k reviews (free)</option>\n            <option value=\"classic\">Old (5 chips)</option>\n          </select>\n        </div>\n\n        <div id=\"edit-group-starmode\" class=\"p-3 bg-slate-950/40 border border-slate-700 rounded-xl flex items-center justify-between gap-3\">\n          <div>\n            <div class=\"text-xs font-bold text-white\">Star picker mode</div>\n            <div class=\"text-[10px] text-slate-400\">Site default = the Site Editor setting</div>\n          </div>\n          <select id=\"edit-input-starmode\" class=\"bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white\">\n            <option value=\"\">Site default</option>\n            <option value=\"pre5\">5 stars pre-selected</option>\n            <option value=\"empty\">Empty stars</option>\n          </select>\n        </div>\n\n        <div id=\"edit-group-premium\" class=\"p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl flex items-center justify-between\">\n          <div>\n            <div class=\"text-xs font-bold text-white flex items-center gap-1.5\">\n              <i data-lucide=\"crown\" class=\"w-3.5 h-3.5 text-amber-400\"></i>\n              <span>Premium Page (Black + Gold)</span>\n            </div>\n            <div class=\"text-[10px] text-slate-400\">ON: premium hub page. OFF: seedha purana tarika</div>\n          </div>\n          <input type=\"checkbox\" id=\"edit-input-premium\" class=\"w-4 h-4 accent-amber-500 rounded cursor-pointer\">\n        </div>\n\n        <div id=\"edit-group-theme\" class=\"p-3 bg-slate-950/40 border border-slate-700 rounded-xl space-y-2\">\n          <div class=\"flex items-center justify-between gap-3\">\n            <label for=\"edit-input-theme\" class=\"text-[11px] font-bold text-slate-400 uppercase\">Hub Theme</label>\n            <select id=\"edit-input-theme\" class=\"bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500\">\n              <option value=\"gold\">Black + Gold</option>\n              <option value=\"silver\">Black + Silver</option>\n              <option value=\"navy\">Navy Blue</option>\n              <option value=\"rose\">Rose Gold</option>\n              <option value=\"emerald\">Emerald Green</option>\n              <option value=\"cafe\">Cafe Warm (Amber)</option>\n              <option value=\"gym\">Gym Bold (Orange)</option>\n              <option value=\"salon\">Salon Pink</option>\n            </select>\n          </div>\n          <label class=\"flex items-center justify-between gap-3 text-[11px] font-bold text-slate-400 uppercase cursor-pointer\">\n            <span>Page par \"Is hafte N taps\" dikhao <span class=\"normal-case font-medium text-slate-500\">(10+ taps hone par)</span></span>\n            <input type=\"checkbox\" id=\"edit-input-proof\" class=\"w-4 h-4 accent-amber-500 rounded cursor-pointer\">\n          </label>\n          <label class=\"flex items-center justify-between gap-3 text-[11px] font-bold text-slate-400 uppercase cursor-pointer\">\n            <span>Customer ko \"Download Card QR\" button dikhao</span>\n            <input type=\"checkbox\" id=\"edit-input-qrdl\" class=\"w-4 h-4 accent-amber-500 rounded cursor-pointer\">\n          </label>\n        </div>\n\n        <div id=\"edit-group-perms\" class=\"p-3 bg-slate-950/40 border border-slate-700 rounded-xl space-y-2\">\n          <div class=\"text-[11px] font-bold text-slate-400 uppercase\">\n            Merchant kya edit kar sakta hai? <span class=\"normal-case font-medium text-slate-500\">(tick = badal sakta hai, bina tick = lock)</span>\n          </div>\n          <div id=\"edit-perms-box\" class=\"grid grid-cols-2 gap-1.5\"></div>\n        </div>\n\n        <div id=\"edit-group-bizname\">\n          <label class=\"block text-[11px] font-bold text-slate-400 uppercase\">Business Name</label>\n          <input type=\"text\" id=\"edit-input-name\" placeholder=\"Business Name\" class=\"w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-sans\">\n        </div>\n        <div id=\"edit-group-category\">\n          <label class=\"block text-[11px] font-bold text-slate-400 uppercase\">Category</label>\n          <select id=\"edit-input-category\" class=\"w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-sans\">\n            <option value=\"Auto-detect from Business Name\">Auto-detect from Business Name</option>\n            <option value=\"Cafe & Coffee Shop\">Cafe & Coffee Shop</option>\n            <option value=\"Restaurant\">Restaurant</option>\n            <option value=\"Fast Food & Street Food\">Fast Food & Street Food</option>\n            <option value=\"Bakery & Cake Shop\">Bakery & Cake Shop</option>\n            <option value=\"Sweets & Mithai\">Sweets & Mithai</option>\n            <option value=\"Salon (Men & Unisex)\">Salon (Men & Unisex)</option>\n            <option value=\"Beauty Parlour (Ladies)\">Beauty Parlour (Ladies)</option>\n            <option value=\"Barber Shop\">Barber Shop</option>\n            <option value=\"Nail Studio & Nail Art\">Nail Studio & Nail Art</option>\n            <option value=\"Spa & Massage\">Spa & Massage</option>\n            <option value=\"Makeup & Bridal Studio\">Makeup & Bridal Studio</option>\n            <option value=\"Dental Clinic\">Dental Clinic</option>\n            <option value=\"Clinic & Doctor\">Clinic & Doctor</option>\n            <option value=\"Pharmacy & Medical Store\">Pharmacy & Medical Store</option>\n            <option value=\"Physio & Wellness\">Physio & Wellness</option>\n            <option value=\"Gym, Fitness Club & Crossfit\">Gym & Fitness Club</option>\n            <option value=\"Mobile & Phone Shop\">Mobile & Phone Shop</option>\n            <option value=\"Laptop & Electronics\">Laptop & Electronics</option>\n            <option value=\"Car Detailing & Wash\">Car Detailing & Wash</option>\n            <option value=\"Garage & Bike Service\">Garage & Bike Service</option>\n            <option value=\"Jewellery, Gold, Silver & Bridal\">Jewellery & Showroom</option>\n            <option value=\"Optical & Eyewear Store\">Optical & Eyewear Store</option>\n            <option value=\"Fashion, Clothing & Boutique\">Clothing & Boutique</option>\n            <option value=\"General Store & Local Business\">General Local Store</option>\n            <option value=\"School & Pre-School\">School & Pre-School</option>\n            <option value=\"College & University\">College & University</option>\n            <option value=\"Coaching & Tuition\">Coaching & Tuition</option>\n            <option value=\"Hotel & Stay\">Hotel & Stay</option>\n            <option value=\"Photography & Studio\">Photography & Studio</option>\n            <option value=\"Other\">Other</option>\n            <optgroup label=\"Older choices\">\n            <option value=\"Cafe, Restaurant & Fast Food\">Cafe & Restaurant (older)</option>\n            <option value=\"Salon, Spa & Beauty Parlour\">Salon & Beauty Parlour (older)</option>\n            <option value=\"Dental Clinic, Hospital & Doctors\">Clinic & Healthcare (older)</option>\n            <option value=\"Car Detailing, Wash & Automobile Garage\">Car Detailing & Garage (older)</option>\n            </optgroup>\n          </select>\n        </div>\n        <div>\n          <label class=\"block text-[11px] font-bold text-slate-400 uppercase\">Primary URL (Review / Menu PDF)</label>\n          <input type=\"url\" id=\"edit-input-url\" placeholder=\"https://...\" class=\"w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono\">\n        </div>\n        <div id=\"edit-group-insta\">\n          <label class=\"block text-[11px] font-bold text-slate-400 uppercase\">Instagram Profile</label>\n          <input type=\"text\" id=\"edit-input-insta\" placeholder=\"username or URL\" class=\"w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono\">\n        </div>\n        <div id=\"edit-group-wp\">\n          <label class=\"block text-[11px] font-bold text-slate-400 uppercase\">WhatsApp & Contact Number</label>\n          <input type=\"tel\" id=\"edit-input-wp\" placeholder=\"10-digit number\" class=\"w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono\">\n        </div>\n        <div id=\"edit-group-extra\">\n          <div id=\"edit-extra-fields\" class=\"space-y-3\"></div>\n        </div>\n        <div id=\"edit-group-client\" class=\"p-3 bg-slate-950/40 border border-slate-700 rounded-xl space-y-2\">\n          <div class=\"text-[11px] font-bold text-slate-400 uppercase\">\n            Client Details <span class=\"normal-case font-medium text-slate-500\">(sirf aapke liye, customer ko nahi dikhta)</span>\n          </div>\n          <input type=\"text\" id=\"edit-input-client\" maxlength=\"80\" placeholder=\"Client ka naam / dukaan malik\"\n            class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-sans\">\n          <div class=\"grid grid-cols-2 gap-2\">\n            <input type=\"number\" id=\"edit-input-amount\" min=\"0\" step=\"1\" placeholder=\"Amount (Rs)\"\n              class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-mono\">\n            <select id=\"edit-input-pay\" class=\"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500\">\n              <option value=\"\">Payment: --</option>\n              <option value=\"paid\">Paid</option>\n              <option value=\"pending\">Pending</option>\n            </select>\n          </div>\n        </div>\n        <div id=\"edit-feedback-box\" class=\"hidden p-3 bg-slate-950/40 border border-amber-500/30 rounded-xl\">\n          <div class=\"text-[11px] font-bold text-amber-200 uppercase mb-1.5\">Customer feedback <span class=\"normal-case font-medium text-slate-500\">(private, removed automatically after 30 days)</span></div>\n          <div id=\"edit-feedback-list\" class=\"space-y-1.5 text-[11px] text-slate-300 font-sans max-h-48 overflow-y-auto\"></div>\n        </div>\n        <div id=\"edit-reseller-box\" class=\"hidden p-3 bg-slate-950/40 border border-sky-500/30 rounded-xl space-y-2\">\n          <div class=\"text-[11px] font-bold text-sky-300 uppercase\">Reseller</div>\n          <div id=\"edit-reseller-text\" class=\"text-[11px] text-slate-300 font-sans\"></div>\n          <div class=\"flex flex-wrap gap-2\">\n            <button type=\"button\" id=\"edit-reopen-btn\" onclick=\"adminReopen()\" class=\"hidden px-3 py-1.5 bg-sky-600 hover:bg-sky-500 rounded-lg text-[11px] font-bold text-white\">Re-open for reseller</button>\n            <button type=\"button\" id=\"edit-upiyes-btn\" onclick=\"adminUpiDecide(currentEditingId,'approve')\" class=\"hidden px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-[11px] font-bold text-white\">Approve new UPI now</button>\n            <button type=\"button\" id=\"edit-upino-btn\" onclick=\"adminUpiDecide(currentEditingId,'reject')\" class=\"hidden px-3 py-1.5 bg-rose-700 hover:bg-rose-600 rounded-lg text-[11px] font-bold text-white\">Reject new UPI</button>\n            <button type=\"button\" id=\"edit-ackupi-btn\" onclick=\"adminAckUpi(currentEditingId)\" class=\"hidden px-3 py-1.5 bg-rose-600 hover:bg-rose-500 rounded-lg text-[11px] font-bold text-white\">UPI changed: mark as checked</button>\n          </div>\n        </div>\n        <div id=\"edit-history-box\" class=\"hidden p-3 bg-slate-950/40 border border-slate-700 rounded-xl\">\n          <div class=\"text-[11px] font-bold text-slate-400 uppercase mb-1.5\">Recent changes <span class=\"normal-case font-medium text-slate-500\">(kisne kab kya badla, values nahi dikhte)</span></div>\n          <div id=\"edit-history-list\" class=\"space-y-1 text-[11px] text-slate-300 font-sans\"></div>\n        </div>\n        <div>\n          <label class=\"block text-[11px] font-bold text-slate-400 uppercase\">Shop owner email <span class=\"normal-case font-medium text-slate-500\">(for UPI / PIN change alerts, optional)</span></label>\n          <input type=\"email\" id=\"edit-input-alertemail\" maxlength=\"120\" placeholder=\"owner@example.com\" class=\"w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500\">\n        </div>\n        <div>\n          <label class=\"block text-[11px] font-bold text-slate-400 uppercase\">Security PIN</label>\n          <input type=\"text\" id=\"edit-input-pin\" maxlength=\"6\" class=\"w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono\">\n        </div>\n\n        <div id=\"edit-group-link\" class=\"p-3 bg-slate-950/40 border border-slate-700 rounded-xl space-y-2\">\n          <div class=\"text-[11px] font-bold text-slate-300 uppercase\">Linked Cards (optional)</div>\n          <div>\n            <label class=\"block text-[11px] font-bold text-slate-400\">Main Card ID (is card ki details us card se aayengi)</label>\n            <input type=\"text\" id=\"edit-input-main\" placeholder=\"e.g. TAP101 (khali = ye card alag chalega)\" maxlength=\"24\" class=\"w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono\">\n            <p id=\"edit-link-note\" class=\"hidden text-[10px] text-amber-300 mt-1\"></p>\n          </div>\n          <div>\n            <label class=\"block text-[11px] font-bold text-slate-400\">Is card ko main bana ke ye cards jodo (IDs, comma ya space se)</label>\n            <textarea id=\"edit-input-children\" rows=\"2\" placeholder=\"TAP102, TAP103, TAP104\" class=\"w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono\"></textarea>\n            <p id=\"edit-children-info\" class=\"text-[10px] text-slate-400 mt-1\"></p>\n          </div>\n          <p class=\"text-[10px] text-slate-500\">Jude cards ki ID, QR, PIN aur tap count alag rehte hain. Details (naam, links, offer, theme) sirf main card se aati hain. Shop wala main card ke PIN se sab badalta hai.</p>\n        </div>\n\n        <div class=\"pt-2 flex items-center gap-2\">\n          <button type=\"submit\" class=\"flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold\">\n            Update Card\n          </button>\n          <button type=\"button\" onclick=\"unlinkActiveTag()\" class=\"px-3 py-2 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 rounded-xl text-xs font-semibold\">\n            Unlink\n          </button>\n        </div>\n      </form>\n    </div>\n  </div>\n<div id=\"bulk-modal\" class=\"hidden no-print fixed inset-0 z-[90] bg-black/70 flex items-center justify-center p-4\" onclick=\"if(event.target===this)closeBulk()\">\n    <div class=\"w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-4 space-y-3 text-left\">\n      <div class=\"flex items-center justify-between\">\n        <div class=\"text-sm font-bold text-white\">Bulk switches (saare cards ek saath)</div>\n        <button type=\"button\" onclick=\"closeBulk()\" class=\"text-slate-400 hover:text-white text-lg leading-none px-1\">&times;</button>\n      </div>\n      <div>\n        <label class=\"block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1\">Kin cards par</label>\n        <select id=\"bulk-scope\" class=\"w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white\">\n          <option value=\"review\">Sirf review cards (TAP series)</option>\n          <option value=\"all\">Sab cards (TAP, HUB, ONE, SAF, menu)</option>\n          <option value=\"filtered\">Sirf jo list me abhi dikh rahe hain (search/filter ke baad)</option>\n        </select>\n      </div>\n      <div class=\"p-3 bg-slate-950/60 border border-slate-800 rounded-xl\">\n        <div class=\"text-xs font-bold text-white mb-1\">Smart Review Suggestions</div>\n        <div class=\"text-[10px] text-slate-400 mb-2\">OFF par card par koi review suggestion nahi dikhta (na AI, na chips).</div>\n        <div class=\"flex gap-2\">\n          <button type=\"button\" onclick=\"bulkApply({ aiEnabled: true }, 'Smart Review ON')\" class=\"flex-1 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white\">Sab ON</button>\n          <button type=\"button\" onclick=\"bulkApply({ aiEnabled: false }, 'Smart Review OFF')\" class=\"flex-1 py-1.5 rounded-lg text-xs font-bold bg-slate-700 hover:bg-slate-600 text-white\">Sab OFF</button>\n        </div>\n      </div>\n      <div class=\"p-3 bg-slate-950/60 border border-slate-800 rounded-xl\">\n        <div class=\"text-xs font-bold text-white mb-1\">Review style</div>\n        <div class=\"text-[10px] text-slate-400 mb-2\">Har card ki apni setting is se badal jayegi.</div>\n        <div class=\"flex gap-2\">\n          <select id=\"bulk-style\" class=\"flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white\">\n            <option value=\"\">Site default</option>\n            <option value=\"ai\">AI (1 review + Change)</option>\n            <option value=\"combo\">Same look, my 65k (free)</option>\n            <option value=\"classic\">Old (5 chips)</option>\n          </select>\n          <button type=\"button\" onclick=\"bulkApplyStyle()\" class=\"px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white\">Apply</button>\n        </div>\n      </div>\n      <p id=\"bulk-msg\" class=\"text-[11px] text-emerald-300 hidden\"></p>\n    </div>\n  </div>\n<div id=\"report-modal\" class=\"hidden no-print fixed inset-0 z-[90] bg-black/70 flex items-center justify-center p-3\" onclick=\"if(event.target===this)closeReport()\">\n    <div class=\"w-full max-w-2xl max-h-[88vh] flex flex-col bg-slate-900 border border-slate-700 rounded-2xl p-4 text-left\">\n      <div class=\"flex items-center justify-between mb-3\">\n        <div class=\"text-sm font-bold text-white\">Monthly report</div>\n        <button type=\"button\" onclick=\"closeReport()\" class=\"text-slate-400 hover:text-white text-lg leading-none px-1\">&times;</button>\n      </div>\n      <div class=\"flex flex-wrap items-center gap-2 mb-3\">\n        <select id=\"report-month\" onchange=\"renderReport()\" class=\"bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white\">\n          <option value=\"0\">Is mahine</option>\n          <option value=\"-1\">Pichhla mahina</option>\n          <option value=\"-2\">Us se pichhla mahina</option>\n        </select>\n        <label class=\"flex items-center gap-1.5 text-xs text-slate-300\"><input type=\"checkbox\" id=\"report-inactive\" onchange=\"renderReport()\" class=\"accent-amber-500\"> Sirf inactive (15+ din)</label>\n        <label class=\"flex items-center gap-1.5 text-xs text-slate-300\"><input type=\"checkbox\" id=\"report-hide-sent\" onchange=\"renderReport()\" class=\"accent-emerald-500\"> Bheje hue chhupao</label>\n        <button type=\"button\" onclick=\"reportNext()\" class=\"px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold\">Next &rarr; WhatsApp</button>\n        <button type=\"button\" onclick=\"downloadReportCsv()\" class=\"ml-auto px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold\">CSV</button>\n      </div>\n      <div id=\"report-summary\" class=\"text-[11px] text-slate-400 mb-2\"></div>\n      <div id=\"report-list\" class=\"overflow-y-auto space-y-1.5 pr-1\"></div>\n    </div>\n  </div>\n<div id=\"modal-reset\" class=\"fixed inset-0 z-[60] hidden bg-black/80 backdrop-blur-sm flex items-center justify-center p-4\" onclick=\"if(event.target===this)closeResetModal()\">\n  <div class=\"w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-5 text-white max-h-[90vh] overflow-y-auto\">\n    <h3 class=\"text-base font-bold\">Reset card <span id=\"reset-card-id\" class=\"font-mono text-indigo-300\"></span></h3>\n    <p class=\"text-[11px] text-slate-400 mt-1\">Tick what you want to remove. Everything else stays as it is.</p>\n    <div class=\"mt-3 space-y-2 text-xs\">\n      <label class=\"flex items-start gap-2\"><input type=\"checkbox\" value=\"taps\" class=\"mt-0.5 w-4 h-4 accent-rose-500\"><span><b>Taps</b> <span class=\"text-slate-400\">tap count and tap chart</span></span></label>\n      <label class=\"flex items-start gap-2\"><input type=\"checkbox\" value=\"feedback\" class=\"mt-0.5 w-4 h-4 accent-rose-500\"><span><b>Customer feedback</b> <span class=\"text-slate-400\">private feedback list</span></span></label>\n      <label class=\"flex items-start gap-2\"><input type=\"checkbox\" value=\"details\" class=\"mt-0.5 w-4 h-4 accent-rose-500\"><span><b>Card details</b> <span class=\"text-slate-400\">name, links, UPI, photos, offers, theme, linking</span></span></label>\n      <label class=\"flex items-start gap-2\"><input type=\"checkbox\" value=\"history\" class=\"mt-0.5 w-4 h-4 accent-rose-500\"><span><b>Change history</b></span></label>\n      <label class=\"flex items-start gap-2\"><input type=\"checkbox\" value=\"owner\" class=\"mt-0.5 w-4 h-4 accent-rose-500\"><span><b>Owner PIN &amp; owner email</b> <span class=\"text-slate-400\">shop owner cannot edit until you set a new PIN</span></span></label>\n      <label class=\"flex items-start gap-2\"><input type=\"checkbox\" value=\"reseller\" class=\"mt-0.5 w-4 h-4 accent-rose-500\"><span><b>Reseller link</b> <span class=\"text-slate-400\">card is no longer assigned to a reseller</span></span></label>\n      <label class=\"flex items-start gap-2\"><input type=\"checkbox\" value=\"client\" class=\"mt-0.5 w-4 h-4 accent-rose-500\"><span><b>Client &amp; payment record</b></span></label>\n    </div>\n    <button type=\"button\" onclick=\"resetSelectAll()\" class=\"mt-3 text-[11px] font-bold text-amber-300 underline\">Select all (make it a brand new card)</button>\n    <div class=\"mt-4 flex gap-2\">\n      <button type=\"button\" onclick=\"closeResetModal()\" class=\"flex-1 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold\">Cancel</button>\n      <button type=\"button\" id=\"reset-go-btn\" onclick=\"doResetCard()\" class=\"flex-1 py-2 bg-rose-600 hover:bg-rose-500 rounded-xl text-xs font-bold\">Remove selected</button>\n    </div>\n  </div>\n</div>\n<div id=\"modal-handover-pin\" class=\"fixed inset-0 bg-black/85 backdrop-blur-md z-[60] hidden flex items-center justify-center p-4\">\n    <div class=\"bg-slate-900 border border-amber-500/40 rounded-3xl max-w-sm w-full p-6 text-white shadow-2xl text-center\">\n      <h3 class=\"text-base font-bold\">Card handed over</h3>\n      <p id=\"ho-card\" class=\"text-xs text-slate-400 mt-1 font-mono\"></p>\n      <p id=\"ho-warn\" class=\"text-xs text-amber-300 mt-3\">This is the shop's PIN. It is shown <b>only once</b>. Give it to the shop owner now. After this you cannot see it again.</p>\n      <div id=\"ho-pin\" class=\"mt-4 text-4xl font-mono font-black tracking-[0.3em] text-emerald-300 select-all\"></div>\n      <button type=\"button\" onclick=\"copyHandoverPin()\" id=\"ho-copy\" class=\"mt-4 w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold\">Copy PIN</button>\n      <p id=\"ho-last\" class=\"text-[11px] text-slate-400 mt-3\">The shop will be asked to set its own new PIN the first time it opens the settings.</p>\n      <p id=\"ho-hidden-note\" class=\"hidden text-sm text-emerald-300 mt-4\">TapSpot has been notified and will send the shop its PIN directly. You do not need to do anything else.</p>\n      <button type=\"button\" id=\"ho-done\" onclick=\"closeHandoverPin()\" class=\"mt-3 w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold\">I have given the PIN to the shop</button>\n    </div>\n  </div>";document.body.insertAdjacentHTML("beforeend",h);})();
const SECRETS_COLLECTION = 'nfcSecrets';

const CLIENTS_COLLECTION = 'nfcClients';

let currentEditingId = null;

let pinsMap = {};

function getPin(tag) {
      return pinsMap[tag.id] || tag.pin || '—';
    }

function generatePin() {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      return String(100000 + (buf[0] % 900000));
    }

function updateMigrateBtn() {
      const btn = document.getElementById('btn-migrate-pins');
      if (btn) btn.classList.toggle('hidden', !tags.some(t => t.pin));
    }

async function migratePinsToSecrets() {
      const legacy = tags.filter(t => t.pin);
      if (!legacy.length) return;
      if (!confirm(`${legacy.length} cards ke PIN public jagah se hata ke secure jagah me daalne hain?`)) return;
      try {
        for (let i = 0; i < legacy.length; i += 200) {
          const b = db.batch();
          legacy.slice(i, i + 200).forEach(t => {
            b.set(db.collection(SECRETS_COLLECTION).doc(t.id), { pin: t.pin }, { merge: true });
            b.update(db.collection(COLLECTION_NAME).doc(t.id), { pin: firebase.firestore.FieldValue.delete() });
          });
          await b.commit();
        }
        showToast("PINs secure ho gaye!");
      } catch (err) {
        alert("Migration failed: " + err.message);
      }
    }

function isSevenDaysDue(tag) {
      if (!tag.url || tag.url.trim() === "" || tag.checkinSent === true) return false;
      const ts = tag.activatedAt || tag.createdAt;
      if (!ts || typeof ts.toDate !== 'function') return false;
      const diffMs = Date.now() - ts.toDate().getTime();
      return diffMs >= 7 * 24 * 60 * 60 * 1000;
    }

function sendClientWhatsApp(cardId, msgType) {
      const tag = tags.find(t => t.id === cardId);
      if (!tag) return;

      const cleanNum = formatWhatsAppNumber(tag.whatsapp);
      if (!cleanNum) {
        showToast("WhatsApp number missing! Edit card first.");
        openEditModal(cardId);
        return;
      }

      const shopLabel = (tag.title && tag.title !== tag.id) ? tag.title.trim() : "aapki shop";
      let msg = "";

      if (msgType === 'welcome') {
        msg = [
          "*Welcome to TapSpot!* 🚀",
          "",
          `Namaste Bhaiya, *${shopLabel}* ka *TapSpot NFC Card* (${tag.id}) ab active aur ready to use hai.`,
          "",
          "*Kaise use karein:*",
          "1. Billing ke time customer ke phone ke peeche (ya upar) card touch karwayein.",
          "2. 3 second mein aapka Google Review / Connect Hub page khul jayega.",
          "3. Agar kisi phone mein NFC off ho, toh card par diya QR scan kar sakte hain.",
          "",
          `*Aapka Secret Edit PIN:* *${getPin(tag)}*`,
          "_(Card page ke neeche 3 baar tap karke is PIN se aap khud bhi apne links aur Total Taps dekh/update kar sakte hain.)_",
          "",
          "*Support & Updates:*",
          "Kabhi bhi link update karwana ho (Instagram, WhatsApp ya Google link) ya naye cards chahiye hon, toh bas isi number pe message kar dein.",
          "",
          "Aapke business ki growth ke liye all the best!",
          "— *Yash | TapSpot*"
        ].join("\n");
      } else {
        msg = [
          `Namaste Bhaiya, Yash bol raha hoon TapSpot se! *${shopLabel}* ke card ko lage hue 1 hafta ho gaya hai—kaisa chal raha hai? Customers tap kar rahe hain na, aur reviews badhne shuru hue?`,
          "",
          "Agar sab badhiya chal raha ho aur aapke kisi jaankar shop owner ko bhi yeh card chahiye ho, toh mera number zaroor share kijiyega. Koi bhi help chahiye ho toh batana!"
        ].join("\n");
      }

      window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(msg)}`, '_blank');

      const updatePayload = msgType === 'welcome'
        ? { welcomeSent: true, welcomeSentAt: firebase.firestore.FieldValue.serverTimestamp() }
        : { checkinSent: true, checkinSentAt: firebase.firestore.FieldValue.serverTimestamp() };

      db.collection(COLLECTION_NAME).doc(cardId).update(updatePayload)
        .then(() => showToast(msgType === 'welcome' ? `${cardId}: Welcome opened!` : `${cardId}: 7-Day Check-in opened!`))
        .catch(err => console.warn(err));
    }

function checkAdminAuth() {
      auth.onAuthStateChanged((user) => {
        const modal = document.getElementById('admin-auth-modal');
        if (user && ADMIN_UIDS.includes(user.uid)) {
          modal.classList.add('hidden');
          showAdminView();
        } else {
          document.getElementById('view-admin').classList.add('hidden');
          modal.classList.remove('hidden');
          lucide.createIcons();
        }
      });
    }

async function handleAdminLogin(e) {
      e.preventDefault();
      const email = document.getElementById('input-admin-email').value.trim();
      const password = document.getElementById('input-admin-password').value;
      const errEl = document.getElementById('admin-pin-err');
      const btn = document.getElementById('btn-admin-login');

      errEl.classList.add('hidden');
      btn.disabled = true;
      btn.innerText = "Signing in...";

      try {
        const _code = (document.getElementById('input-admin-code') || {}).value || '';
        const cred = await auth.signInWithEmailAndPassword(email, password, _code.replace(/\s/g, ''));
        if (!ADMIN_UIDS.includes(cred.user.uid)) {
          const badUid = cred.user.uid;
          await auth.signOut();
          throw new Error(`Unauthorized UID: ${badUid}`);
        }
      } catch (err) {
        errEl.innerText = err.message || "Invalid email or password!";
        errEl.classList.remove('hidden');
        if (err && (err.apiCode === 'need_code' || err.apiCode === 'wrong_code')) {
          // Password sahi tha, ab 2FA code chahiye: password wahi rehne do, code ka box dikhao
          const cb = document.getElementById('admin-code-box'); if (cb) cb.classList.remove('hidden');
          const ci = document.getElementById('input-admin-code'); if (ci) { ci.value = ''; ci.focus(); }
        } else {
          document.getElementById('input-admin-password').value = "";
        }
      } finally {
        btn.disabled = false;
        btn.innerHTML = '<i data-lucide="lock" class="w-4 h-4"></i><span>Sign In to Admin Studio</span>';
        lucide.createIcons();
      }
    }

function lockAdmin() {
      auth.signOut().then(() => location.reload());
    }

function showAdminView() {
      document.getElementById('view-admin').classList.remove('hidden');
      populateSiteEditorForm({});
      listenToFirebaseTags();
      lucide.createIcons();
    }

let __tagsLoaded = false;

let __tagsErr = '';

let __loadT0 = 0;

let __slowTimer = null;

function setSyncBadge(kind, text) {
      const b = document.getElementById('sync-badge'), d = document.getElementById('sync-dot'), t = document.getElementById('sync-text');
      if (!b || !d || !t) return;
      const pal = {
        loading: ['bg-amber-500/20 text-amber-300 border-amber-500/30', 'bg-amber-400 animate-pulse'],
        ok: ['bg-emerald-500/20 text-emerald-300 border-emerald-500/30', 'bg-emerald-400'],
        err: ['bg-rose-500/20 text-rose-300 border-rose-500/30', 'bg-rose-400']
      }[kind];
      b.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border ' + pal[0];
      d.className = 'w-1.5 h-1.5 rounded-full ' + pal[1];
      t.textContent = text;
    }

function listenToFirebaseTags() {
      __tagsLoaded = false;
      __tagsErr = '';
      __loadT0 = performance.now();
      setSyncBadge('loading', 'LOADING…');
      clearTimeout(__slowTimer);
      __slowTimer = setTimeout(() => { if (!__tagsLoaded) setSyncBadge('loading', 'SLOW NETWORK…'); }, 6000);
      if (window._unsubTags) window._unsubTags();
      if (window._unsubSecrets) window._unsubSecrets();
      if (window._unsubClients) window._unsubClients();

      window._unsubSecrets = db.collection(SECRETS_COLLECTION).onSnapshot((snap) => {
        pinsMap = {};
        snap.forEach(d => { pinsMap[d.id] = d.data().pin; });
        renderTagsTable();
        renderHubTable(); renderOneTable();
        renderMenuTable();
        renderSafTable();
      }, (err) => console.error("Secrets Error: ", err));

      window._unsubClients = db.collection(CLIENTS_COLLECTION).onSnapshot((snap) => {
        clientsMap = {};
        snap.forEach(d => { clientsMap[d.id] = d.data(); });
        renderTagsTable();
        renderHubTable(); renderOneTable();
        renderMenuTable();
        renderSafTable();
      }, (err) => console.error("Clients Error: ", err));

      window._unsubTags = db.collection(COLLECTION_NAME).onSnapshot((snapshot) => {
        tags = [];
        snapshot.forEach(doc => {
          if (doc.id === 'SITE_CONFIG') {
            window.__siteCfgData = doc.data();
            applySiteConfig(doc.data());
            {
              // Form tabhi bharo jab config sach me badli ho aur admin kuch type na kar raha ho
              // (pehle har customer tap par form reset ho jata tha)
              const _j = JSON.stringify(doc.data());
              if (!window.__seDirty && _j !== window.__seLastJson) { window.__seLastJson = _j; populateSiteEditorForm(doc.data()); }
            }
            return;
          }
          tags.push({ id: doc.id, ...doc.data() });
        });

        tags.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true, sensitivity: 'base' }));
        updateMigrateBtn();

        if (!__tagsLoaded) {
          __tagsLoaded = true;
          clearTimeout(__slowTimer);
          // Pehli baar kitna data aaya, ye bhi dikha dete hain (bade photos wale cards load dheere karte hain)
          let kb = 0;
          try { snapshot.forEach(d => { kb += JSON.stringify(d.data()).length; }); kb = Math.round(kb / 1024); } catch (e) { kb = 0; }
          const secs = ((performance.now() - __loadT0) / 1000).toFixed(1);
          setSyncBadge('ok', `SYNCED · ${tags.length} cards · ${secs}s` + (kb ? ` · ${kb >= 1024 ? (kb / 1024).toFixed(1) + 'MB' : kb + 'KB'}` : ''));
        }

        renderTagsTable();
        renderHubTable(); renderOneTable();
        renderMenuTable();
        renderSafTable();
        // Print sheet aur QR Studio me saare cards ke QR banate hain (bhaari kaam). Pehle har snapshot par
        // (har customer tap par bhi) ye sab dobara banta tha aur iPad ki memory bhar jati thi, jisse tab crash/reload hota tha.
        // Ab sirf wahi tab dobara banta hai jo abhi khula hai (tab badalne par switchTab khud bana deta hai).
        if (currentListTab === 'batch') renderStandees();
        if (currentListTab === 'qr-studio') renderQrStudio();
      }, (error) => {
        console.error("Firestore Error: ", error);
        __tagsLoaded = true;
        __tagsErr = (error && (error.code || error.message)) || 'error';
        clearTimeout(__slowTimer);
        setSyncBadge('err', 'ERROR · reload karo');
        renderTagsTable(); renderHubTable(); renderOneTable(); renderMenuTable(); renderSafTable();
      });
    }

function updateSystemDomain(val) {
      baseDomain = val.trim();
      localStorage.setItem(DOMAIN_KEY, baseDomain);
      renderStandees();
      renderTagsTable();
      renderHubTable(); renderOneTable();
      renderMenuTable();
      showToast("Domain updated!");
    }

function resetDomainToCurrent() {
      baseDomain = window.location.origin + window.location.pathname;
      document.getElementById('cfg-domain').value = baseDomain;
      localStorage.setItem(DOMAIN_KEY, baseDomain);
      renderStandees();
      renderTagsTable();
      renderHubTable(); renderOneTable();
      renderMenuTable();
      showToast("Domain reset to current URL.");
    }

let listQuery = '', listFilter = 'all', listSort = 'id', currentListTab = 'tags';

let printSel = new Set();

let printOnlySelected = false;

function tapCellHtml(tag) {
      const last = lastTapInfo(tag);
      return `<td class="py-3 px-4 text-center font-bold text-slate-200">${esc(tag.taps || 0)}<div class="text-[10px] font-sans font-medium ${last.stale ? 'text-amber-400' : 'text-slate-500'}">${esc(last.text)}</div></td>`;
    }

function matchesQuery(tag) {
      const q = listQuery.trim().toLowerCase();
      if (!q) return true;
      const c = clientsMap[tag.id] || {};
      return [tag.id, tag.title, tag.category, tag.whatsapp, tag.url, c.clientName]
        .some(v => String(v || '').toLowerCase().includes(q));
    }

function matchesFilter(tag) {
      switch (listFilter) {
        case 'active': return isActivated(tag);
        case 'pending': return !isActivated(tag);
        case 'due7': return isSevenDaysDue(tag);
        case 'zero': return !(tag.taps > 0);
        case 'stale': { const l = lastTapInfo(tag); return isActivated(tag) && (l.never || l.stale); }
        case 'unpaid': return (clientsMap[tag.id] || {}).payStatus === 'pending';
        default: return true;
      }
    }

function applyListView(arr, tabName) {
      if (tabName === 'tags') { try { updateInactiveBadge(); } catch (e) {} }
      let out = arr.filter(t => matchesQuery(t) && matchesFilter(t));
      if (listSort === 'taps') out = out.slice().sort((a, b) => (b.taps || 0) - (a.taps || 0));
      else if (listSort === 'recent') out = out.slice().sort((a, b) => tsMillis(b.lastTapAt) - tsMillis(a.lastTapAt));
      else if (listSort === 'stale') out = out.slice().sort((a, b) => tsMillis(a.lastTapAt) - tsMillis(b.lastTapAt));
      if (tabName === currentListTab) {
        const el = document.getElementById('list-count');
        if (el) el.textContent = __tagsLoaded ? `${out.length} / ${arr.length} cards` : 'loading…';
      }
      return out;
    }

function emptyMsg(defaultText) {
      if (!__tagsLoaded) return 'Cards load ho rahe hain… (pehli baar thoda time lag sakta hai)';
      if (__tagsErr) return 'Cards load nahi ho paaye (' + __tagsErr + '). Page reload karke dekho, ya internet check karo.';
      return (listQuery.trim() || listFilter !== 'all') ? 'Koi card match nahi hua. Search ya filter badal ke dekho.' : defaultText;
    }

function onListControl() {
      listQuery = document.getElementById('list-search').value;
      listFilter = document.getElementById('list-filter').value;
      listSort = document.getElementById('list-sort').value;
      renderTagsTable(); renderHubTable(); renderOneTable(); renderMenuTable(); renderSafTable();
    }

function adminInfoHtml(tag) {
      let _lk = '';
      if (tag.mainId) _lk = `<div class="text-[10px] font-sans font-bold text-indigo-300 truncate">&rarr; ${esc(tag.mainId)}</div>`;
      else { const _n = tags.reduce((a, t) => a + (t.mainId === tag.id ? 1 : 0), 0); if (_n) _lk = `<div class="text-[10px] font-sans font-bold text-amber-300 truncate">MAIN &bull; ${_n} linked</div>`; }
      const _rb = resellerBadgeHtml(tag);
      _lk += _rb;
      const c = clientsMap[tag.id];
      if (!c) return _lk;
      const parts = [];
      if (c.clientName) parts.push(esc(c.clientName));
      if (c.amount !== undefined && c.amount !== null && c.amount !== '') parts.push('Rs ' + esc(Number(c.amount).toLocaleString('en-IN')));
      if (c.payStatus === 'paid') parts.push('<span class="text-emerald-400">Paid</span>');
      if (c.payStatus === 'pending') parts.push('<span class="text-amber-400">Pending</span>');
      return _lk + (parts.length ? `<div class="text-[10px] font-sans text-slate-400 truncate">${parts.join(' • ')}</div>` : '');
    }

const HIST_LABELS = { 'upi-approve': 'UPI approved', 'upi-reject': 'UPI rejected', 'email-request': 'Email change requested', 'email-verified': 'Email verified', 'email-approve': 'Email change approved', 'email-reject': 'Email change rejected', url: 'Google link', title: 'Name', category: 'Category', insta: 'Instagram', whatsapp: 'WhatsApp', phone: 'Call no.', logo: 'Logo', cover: 'Cover', tagline: 'Tagline', offer: 'Offer', rating: 'Rating', reviewCount: 'Review count', maps: 'Maps', menuUrl: 'Menu link', upi: 'UPI', wifiName: 'WiFi name', wifiPass: 'WiFi password', brandColor: 'Brand color', bannerText: 'Festival banner', bannerUntil: 'Banner date', repeatOffer: 'Welcome-back offer', photo1: 'Photo 1', photo2: 'Photo 2', photo3: 'Photo 3', photo4: 'Photo 4', hubTheme: 'Theme', premiumPage: 'Premium page', aiEnabled: 'Smart Review', reviewStyle: 'Review style', starMode: 'Star mode', showTapProof: 'Tap proof', showQrDownload: 'QR download', editable: 'Permissions', mainId: 'Linked main', pin: 'PIN', handover: 'Handed over to shop', reopen: 'Re-opened for reseller', email: 'Alert email' };

function renderHistory(card) {
      const box = document.getElementById('edit-history-box'), list = document.getElementById('edit-history-list');
      if (!box || !list) return;
      renderResellerBox(card);
      const hs = (card && Array.isArray(card.history)) ? card.history.slice(-12).reverse() : [];
      box.classList.toggle('hidden', !hs.length);
      list.innerHTML = hs.map(e => {
        const when = new Date(Number(e.t) || 0).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
        const who = e.by === 'customer' ? '<span class="text-amber-300 font-bold">Customer</span>'
          : e.by === 'owner-email' ? '<span class="text-emerald-300 font-bold">Shop owner (email)</span>'
          : (typeof e.by === 'string' && e.by.indexOf('reseller:') === 0) ? '<span class="text-sky-300 font-bold">Reseller ' + esc(e.by.slice(9)) + '</span>'
          : '<span class="text-indigo-300 font-bold">Admin</span>';
        return '<div>' + esc(when) + ' • ' + who + ' • ' + esc((e.k || []).map(k => HIST_LABELS[k] || k).join(', ')) + '</div>';
      }).join('');
    }

function changedKeys(card, payload) {
      const out = [];
      Object.keys(payload).forEach(k => {
        if (k === 'history') return;
        const nv = payload[k], ov = card ? card[k] : undefined;
        if (nv && typeof nv === 'object' && !Array.isArray(nv)) { out.push(k); return; }   // delete() jaisa special value
        const a = (ov === undefined || ov === null) ? '' : ov, b = (nv === undefined || nv === null) ? '' : nv;
        if (JSON.stringify(a) !== JSON.stringify(b)) out.push(k);
      });
      return out;
    }

function fillClientFields(id) {
      const c = clientsMap[id] || {};
      document.getElementById('edit-input-client').value = c.clientName || '';
      document.getElementById('edit-input-amount').value = (c.amount === undefined || c.amount === null) ? '' : c.amount;
      document.getElementById('edit-input-pay').value = c.payStatus || '';
    }

function readClientFields() {
      const name = document.getElementById('edit-input-client').value.trim().slice(0, 80);
      const amtRaw = document.getElementById('edit-input-amount').value.trim();
      const pay = document.getElementById('edit-input-pay').value;
      let amount = '';
      if (amtRaw !== '') {
        const n = Number(amtRaw);
        if (!isFinite(n) || n < 0 || n > 10000000) return { data: null, error: "Amount 0 se 1 crore ke beech ek number hona chahiye." };
        amount = Math.round(n);
      }
      if (!['', 'paid', 'pending'].includes(pay)) return { data: null, error: "Payment status galat hai." };
      return { data: { clientName: name, amount, payStatus: pay }, error: '' };
    }

function saveClientData(id, data) {
      const empty = !data.clientName && data.amount === '' && !data.payStatus;
      if (empty && !clientsMap[id]) return Promise.resolve();
      return db.collection(CLIENTS_COLLECTION).doc(id).set(data, { merge: true });
    }

function downloadFile(name, text, mime) {
      const blob = new Blob([text], { type: mime });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }

const tsIso = (ts) => (ts && typeof ts.toDate === 'function') ? ts.toDate().toISOString() : '';

const todayStamp = () => new Date().toISOString().slice(0, 10);

function updateInactiveBadge() {
      const b = document.getElementById('inactive-badge'); if (!b) return;
      const n = reportCards().filter(isInactive).length;
      b.textContent = '⚠ ' + n + ' cards 15+ din se inactive';
      b.classList.toggle('hidden', !n || !__tagsLoaded);
    }

function showInactive() {
      const f = document.getElementById('list-filter'); if (f) f.value = 'stale';
      onListControl();
    }

function openReport() { const m = document.getElementById('report-modal'); if (m) { m.classList.remove('hidden'); renderReport(); adminFeedbackMap(true); } }

function closeReport() { const m = document.getElementById('report-modal'); if (m) m.classList.add('hidden'); }

function reportNext() {
      const mk = reportMonthKey(), only = (document.getElementById('report-inactive') || {}).checked;
      let list = reportCards().filter(t => t.reportSent !== mk && formatWhatsAppNumber(t.whatsapp));
      if (only) list = list.filter(isInactive);
      list = list.map(t => ({ t, n: monthTaps(t, mk) })).sort((a, b) => b.n - a.n);
      if (!list.length) { showToast('Sab ko bhej diya (ya WhatsApp number nahi hai).'); return; }
      reportSend(list[0].t.id);
    }

function downloadReportCsv() {
      const mk = reportMonthKey(); const rows = reportCards().map(t => { const c = clientsMap[t.id] || {}; return [t.id, (t.title && t.title !== t.id) ? t.title : '', c.clientName || '', monthTaps(t, mk), t.taps || 0, tsIso(t.lastTapAt), isInactive(t) ? 'inactive' : '']; });
      const csv = '﻿' + [['Card ID', 'Business', 'Client', 'Taps ' + mk, 'Total taps', 'Last tap', 'Status']].concat(rows).map(r => r.map(csvCell).join(',')).join('\r\n');
      downloadFile('tapspot-report-' + mk + '.csv', csv, 'text/csv;charset=utf-8');
    }

function openBulk() { const m = document.getElementById('bulk-modal'); if (m) { m.classList.remove('hidden'); const x = document.getElementById('bulk-msg'); if (x) x.classList.add('hidden'); } }

function closeBulk() { const m = document.getElementById('bulk-modal'); if (m) m.classList.add('hidden'); }

function bulkTargets() {
      const scope = (document.getElementById('bulk-scope') || {}).value || 'review';
      let list = tags.filter(t => t && t.id && t.id !== 'SITE_CONFIG' && /^[A-Za-z0-9_-]{3,24}$/.test(t.id));
      if (scope === 'review') list = list.filter(t => !/^(MNU|HUB|ONE|SAF)/.test(t.id));
      else if (scope === 'filtered') { const ok = new Set(applyListView(list, currentListTab).map(t => t.id)); list = list.filter(t => ok.has(t.id)); }
      return list;
    }

async function bulkApply(payload, label) {
      if (!isAdminSession()) { alert('Ye sirf admin login se ho sakta hai.'); return; }
      const list = bulkTargets();
      if (!list.length) { alert('Koi card nahi mila.'); return; }
      if (!confirm(list.length + ' cards par "' + label + '" lagana hai?')) return;
      const msg = document.getElementById('bulk-msg');
      try {
        for (let i = 0; i < list.length; i += 200) {
          const b = db.batch();
          list.slice(i, i + 200).forEach(t => b.update(db.collection(COLLECTION_NAME).doc(t.id), payload));
          await b.commit();
        }
        if (msg) { msg.textContent = 'Ho gaya: ' + list.length + ' cards (' + label + ')'; msg.classList.remove('hidden'); }
        showToast(list.length + ' cards: ' + label);
      } catch (e) { alert('Bulk fail: ' + (e && e.message ? e.message : e)); }
    }

function bulkApplyStyle() {
      const v = (document.getElementById('bulk-style') || {}).value || '';
      const names = { '': 'Site default', ai: 'AI', combo: 'Same look (free)', classic: 'Old (5 chips)' };
      return bulkApply({ reviewStyle: v }, 'Review style = ' + names[v]);
    }

async function backupToGithubNow() {
      if (!window.CFAPI || !CFAPI.backupNow) { alert('Ye sirf naye (Cloudflare) version me chalta hai.'); return; }
      try {
        const st = await CFAPI.backupStatus().catch(() => ({}));
        const last = st && st.at ? ('Pichhla auto-backup: ' + new Date(st.at).toLocaleString() + (st.ok ? ' (ho gaya, ' + st.cards + ' cards)' : ' (FAIL: ' + (st.error || '') + ')') + '\n\n') : 'Abhi tak koi auto-backup nahi hua.\n\n';
        if (!confirm(last + 'Abhi GitHub me backup bhejna hai?')) return;
        showToast('Backup ja raha hai...');
        const r = await CFAPI.backupNow();
        if (r && r.ok) showToast('Backup ho gaya: ' + r.cards + ' cards (' + r.kb + ' KB). GitHub repo me dekho.');
        else alert('Backup fail: ' + ((r && r.error) || 'pata nahi'));
      } catch (e) { alert('Backup fail: ' + (e && e.message ? e.message : e)); }
    }

function downloadBackupJson() {
      if (!tags.length) { showToast("Backup ke liye koi card nahi hai."); return; }
      const cards = tags.filter(t => t.id !== 'SITE_CONFIG').map(t => {
        const o = {};
        Object.keys(t).forEach(k => { o[k] = (t[k] && typeof t[k].toDate === 'function') ? tsIso(t[k]) : t[k]; });
        const p = getPin(t);
        if (p !== '—') o.pin = p;
        if (clientsMap[t.id]) o.client = clientsMap[t.id];
        return o;
      });
      const _out = { exportedAt: new Date().toISOString(), count: cards.length, cards };
      if (window.__siteCfgData) { const _sc = {}; Object.keys(window.__siteCfgData).forEach(k => { const v = window.__siteCfgData[k]; _sc[k] = (v && typeof v.toDate === 'function') ? tsIso(v) : v; }); _out.siteConfig = _sc; }
      downloadFile(`tapspot-backup-${todayStamp()}.json`, JSON.stringify(_out, null, 2), 'application/json');
      showToast("Backup download hua. File me PIN hain, ise private rakho.");
    }

function fixTsDeep(v, key) {
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        if (typeof v.seconds === 'number' && typeof v.nanoseconds === 'number' && Object.keys(v).length === 2) {
          return firebase.firestore.Timestamp.fromMillis(v.seconds * 1000 + Math.floor(v.nanoseconds / 1e6));
        }
        const o = {};
        Object.keys(v).forEach(k => { o[k] = fixTsDeep(v[k], k); });
        return o;
      }
      if (typeof v === 'string' && key && /At$/.test(key) && /^\d{4}-\d{2}-\d{2}T/.test(v)) {
        const d = new Date(v);
        if (!isNaN(d.getTime())) return firebase.firestore.Timestamp.fromDate(d);
      }
      return v;
    }

async function handleRestoreFile(inp) {
      const f = inp.files && inp.files[0];
      inp.value = '';
      if (!f) return;
      if (!isAdminSession()) { alert('Restore sirf admin login se ho sakta hai.'); return; }
      let data;
      try { data = JSON.parse(await f.text()); } catch (e) { alert('Ye file sahi backup (JSON) nahi hai.'); return; }
      const cards = data && Array.isArray(data.cards) ? data.cards : null;
      if (!cards || !cards.length) { alert('Is file me cards nahi mile. Sahi backup file chuno.'); return; }
      const bad = cards.filter(c => !c || typeof c.id !== 'string' || !/^[A-Za-z0-9_-]{3,24}$/.test(c.id) || c.id === 'SITE_CONFIG');
      if (bad.length) { alert(bad.length + ' entries me card ID galat hai. Restore roka gaya, kuch nahi badla.'); return; }
      if (new Set(cards.map(c => c.id)).size !== cards.length) { alert('File me kuch card ID do baar hain. Restore roka gaya, kuch nahi badla.'); return; }
      const have = new Set(tags.map(t => t.id));
      const fresh = cards.filter(c => !have.has(c.id)).length;
      const withCfg = data.siteConfig && typeof data.siteConfig === 'object';
      const typed = prompt(cards.length + ' cards restore honge (' + fresh + ' naye, ' + (cards.length - fresh) + ' purane overwrite' + (withCfg ? ', landing page settings bhi' : '') + ').\nFile ki date: ' + (data.exportedAt || 'pata nahi') + '\nKuch delete nahi hoga. Aage badhne ke liye RESTORE likho:');
      if (typed !== 'RESTORE') { showToast('Restore cancel kiya.'); return; }
      try {
        const CH = 120;
        for (let i = 0; i < cards.length; i += CH) {
          const b = db.batch();
          cards.slice(i, i + CH).forEach((c) => {
            const { id, pin, client, ...rest } = c;
            b.set(db.collection(COLLECTION_NAME).doc(id), fixTsDeep(rest));
            if (pin && /^\d{6}$/.test(String(pin))) b.set(db.collection(SECRETS_COLLECTION).doc(id), { pin: String(pin) });
            if (client && typeof client === 'object') b.set(db.collection(CLIENTS_COLLECTION).doc(id), fixTsDeep(client));
          });
          await b.commit();
          showToast('Restore ho raha hai... ' + Math.min(i + CH, cards.length) + '/' + cards.length);
        }
        if (withCfg) await db.collection(COLLECTION_NAME).doc('SITE_CONFIG').set(fixTsDeep(data.siteConfig), { merge: true });
        showToast('Restore ho gaya: ' + cards.length + ' cards.');
      } catch (err) {
        alert('Restore beech me ruk gaya: ' + (err && err.message ? err.message : err) + '\nBackup file safe hai, dobara try kar sakte ho.');
      }
    }

function csvCell(v) {
      let s = (v === undefined || v === null) ? '' : String(v);
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    }

function downloadCsv() {
      if (!tags.length) { showToast("Export ke liye koi card nahi hai."); return; }
      const head = ['Card ID', 'Type', 'Business', 'Category', 'Link', 'Instagram', 'WhatsApp', 'PIN', 'Taps', 'Last tap', 'Activated', 'Premium page', 'Client', 'Amount', 'Payment'];
      const rows = tags.map(t => {
        const c = clientsMap[t.id] || {};
        const p = getPin(t);
        return [t.id, t.type || t.id.slice(0, 3), (t.title && t.title !== t.id) ? t.title : '', t.category || '', t.url || '', t.insta || '', t.whatsapp || '',
          p === '—' ? '' : p, t.taps || 0, tsIso(t.lastTapAt), tsIso(t.activatedAt), t.premiumPage === false ? 'OFF' : 'ON',
          c.clientName || '', c.amount === undefined ? '' : c.amount, c.payStatus || ''];
      });
      const csv = '﻿' + [head].concat(rows).map(r => r.map(csvCell).join(',')).join('\r\n');
      downloadFile(`tapspot-cards-${todayStamp()}.csv`, csv, 'text/csv;charset=utf-8');
      showToast("CSV download hua. File me PIN hain, ise private rakho.");
    }

function rowToolsHtml(id) {
      const sid = esc(id);
      return `<button onclick="copyCardLink('${sid}')" title="Copy card link" class="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 align-middle"><i data-lucide="link" class="w-3.5 h-3.5"></i></button>
        <button onclick="downloadCardQR('${sid}')" title="Download QR (PNG)" class="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 align-middle"><i data-lucide="qr-code" class="w-3.5 h-3.5"></i></button>
        <button onclick="downloadCardPng('${sid}')" title="Print card (PNG) - QR + ID ke saath" class="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-amber-300 align-middle"><i data-lucide="image" class="w-3.5 h-3.5"></i></button>`;
    }

function saveCardTheme(sel) { try { localStorage.setItem('tapspot_card_theme', sel.value); } catch (e) {} }

function getSeriesItems(type) {
      return tags.filter(t => {
        if (type === 'saf') return t.id.startsWith('SAF');
        if (type === 'menu') return t.id.startsWith('MNU');
        if (type === 'one') return t.id.startsWith('ONE');
        if (type === 'hub') return t.id.startsWith('HUB');
        return !t.id.startsWith('MNU') && !t.id.startsWith('HUB') && !t.id.startsWith('ONE') && !t.id.startsWith('SAF');
      });
    }

const currentSeriesType = () => { const el = document.getElementById('gen-type'); return el ? el.value : 'review'; };

function updatePrintSelCount() {
      const el = document.getElementById('print-sel-count');
      if (!el) return;
      el.textContent = getSeriesItems(currentSeriesType()).filter(t => printSel.has(t.id)).length;
    }

function selectAllPrint() { getSeriesItems(currentSeriesType()).forEach(t => printSel.add(t.id)); renderStandees(); }

function clearPrintSel() { printSel.clear(); renderStandees(); }

function printSelectedCards() {
      const chosen = getSeriesItems(currentSeriesType()).filter(t => printSel.has(t.id));
      if (!chosen.length) { showToast("Pehle print ke liye cards tick karo."); return; }
      document.body.classList.remove('printing-qr-studio');
      printOnlySelected = true;
      renderStandees();
      const done = () => {
        window.removeEventListener('afterprint', done);
        printOnlySelected = false;
        renderStandees();
      };
      window.addEventListener('afterprint', done);
      setTimeout(() => window.print(), 350);
    }

function triggerPrintSheet() {
      document.body.classList.remove('printing-qr-studio');
      switchTab('batch');
      renderStandees();
      setTimeout(() => {
        window.print();
      }, 350);
    }

function toggleAiPlan(cardId, currentStatus) {
      const nextStatus = !currentStatus;
      db.collection(COLLECTION_NAME).doc(cardId).update({
        aiEnabled: nextStatus
      }).then(() => {
        showToast(nextStatus ? `${cardId}: Smart Reviews Activated!` : `${cardId}: Switched to Basic Plan`);
      }).catch(err => alert("Toggle failed: " + err.message));
    }

function togglePremium(cardId, currentStatus) {
      const nextStatus = !currentStatus;
      db.collection(COLLECTION_NAME).doc(cardId).update({
        premiumPage: nextStatus
      }).then(() => {
        showToast(nextStatus ? `${cardId}: Premium Page ON` : `${cardId}: Premium Page OFF`);
      }).catch(err => alert("Toggle failed: " + err.message));
    }

function togglePrivateGate(cardId, currentStatus) {
      const nextStatus = !currentStatus;
      db.collection(COLLECTION_NAME).doc(cardId).update({
        privateGate: nextStatus
      }).then(() => {
        showToast(nextStatus ? `${cardId}: 1–3★ Private Feedback ON` : `${cardId}: 1–3★ Private Feedback OFF`);
      }).catch(err => alert("Toggle failed: " + err.message));
    }

let rsCur = null, rsAllowed = [], rsCardsList = [];

function rsShow(which) {
      document.getElementById('rs-login').classList.toggle('hidden', which !== 'login');
      document.getElementById('rs-panel').classList.toggle('hidden', which !== 'panel');
      lucide.createIcons();
    }

function showResellerView() {
      document.title = 'TapSpot Reseller';
      document.getElementById('view-reseller').classList.remove('hidden');
      buildExtraFields('rs');
      const src = document.getElementById('act-input-category'), dst = document.getElementById('rs-category');
      if (src && dst) dst.innerHTML = src.innerHTML;
      if (CFAPI.rs.has()) loadRsPanel(); else rsShow('login');
    }

async function rsLogin(e) {
      e.preventDefault();
      const err = document.getElementById('rs-login-err'), btn = document.getElementById('rs-login-btn');
      err.classList.add('hidden'); btn.disabled = true; btn.textContent = 'Signing in...';
      try {
        await CFAPI.rs.login(document.getElementById('rs-login-id').value.trim(), document.getElementById('rs-login-pw').value);
        document.getElementById('rs-login-pw').value = '';
        await loadRsPanel();
      } catch (ex) {
        err.textContent = (ex && ex.message) || 'Could not sign in.'; err.classList.remove('hidden');
        document.getElementById('rs-login-pw').value = '';
      } finally { btn.disabled = false; btn.textContent = 'Sign in'; }
    }

function rsLogout() { CFAPI.rs.logout(); location.reload(); }

function rsSessionOver(ex) {
      if (ex && (ex.status === 401 || ex.code === 'permission-denied')) {
        CFAPI.rs.logout(); rsShow('login');
        const err = document.getElementById('rs-login-err'); err.textContent = 'Your session ended. Please sign in again.'; err.classList.remove('hidden');
        return true;
      }
      return false;
    }

async function loadRsPanel() {
      try {
        const r = await CFAPI.rs.cards();
        rsCardsList = r.cards || [];
        document.getElementById('rs-who').textContent = (r.reseller.name || '') + ' (' + r.reseller.id + ')';
        rsShow('panel'); rsBack(); rsRenderCards();
      } catch (ex) {
        if (!rsSessionOver(ex)) { rsShow('login'); const err = document.getElementById('rs-login-err'); err.textContent = (ex && ex.message) || 'Something went wrong.'; err.classList.remove('hidden'); }
      }
    }

function rsRenderCards() {
      const box = document.getElementById('rs-cards');
      if (!rsCardsList.length) { box.innerHTML = '<p class="text-xs text-slate-500 bg-slate-900 border border-slate-800 rounded-2xl p-4">No cards are assigned to you right now.</p>'; return; }
      box.innerHTML = rsCardsList.map(c => '<button type="button" data-id="' + esc(c.id) + '" class="rs-card-btn w-full text-left bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-2xl px-4 py-3 flex items-center justify-between gap-3">'
        + '<span class="min-w-0"><span class="block font-mono text-xs font-bold text-indigo-300">' + esc(c.id) + '</span><span class="block text-sm text-white truncate">' + (c.title && c.title !== c.id ? esc(c.title) : '<span class="text-slate-500">Not set up yet</span>') + '</span></span>'
        + '<span class="text-[11px] font-bold ' + (c.activated ? 'text-emerald-400' : 'text-amber-300') + '">' + (c.activated ? 'Set up' : 'Pending') + '</span></button>').join('');
      box.querySelectorAll('.rs-card-btn').forEach(b => { b.onclick = () => rsOpen(b.dataset.id); });
    }

function rsBack() {
      rsCur = null;
      document.getElementById('rs-edit').classList.add('hidden');
      document.getElementById('rs-list-box').classList.remove('hidden');
    }

function rsMsg(text, ok) {
      const m = document.getElementById('rs-save-msg');
      m.textContent = text; m.className = 'text-xs ' + (ok ? 'text-emerald-400' : 'text-rose-400');
    }

async function rsOpen(id) {
      try {
        const c = await CFAPI.rs.card(id);
        rsCur = id; rsAllowed = c.allowed || [];
        document.getElementById('rs-edit-id').textContent = id;
        document.getElementById('rs-name').value = (c.title && c.title !== id) ? c.title : '';
        document.getElementById('rs-category').value = c.category || 'Auto-detect from Business Name';
        document.getElementById('rs-url').value = c.url || '';
        document.getElementById('rs-url-label').textContent = id.startsWith('SAF') ? 'Emergency Number (10 digits)' : 'Google Review Link';
        document.getElementById('rs-insta').value = c.insta || '';
        document.getElementById('rs-wp').value = c.whatsapp || '';
        fillExtras('rs', c);
        document.getElementById('rs-save-msg').className = 'hidden';
        document.getElementById('rs-list-box').classList.add('hidden');
        document.getElementById('rs-edit').classList.remove('hidden');
        window.scrollTo(0, 0);
      } catch (ex) {
        if (!rsSessionOver(ex)) { alert((ex && ex.message) || 'Could not open this card.'); loadRsPanel(); }
      }
    }

async function rsSave(e) {
      e.preventDefault();
      if (!rsCur) return;
      const id = rsCur;
      const wp = document.getElementById('rs-wp').value.trim();
      let wpClean = '';
      if (wp) { wpClean = normalizePhone10(wp); if (!wpClean) return rsMsg('WhatsApp number must be 10 digits.', false); }
      let url = document.getElementById('rs-url').value.trim();
      if (id.startsWith('SAF') && url) { url = normalizePhone10(url); if (!url) return rsMsg('Emergency number must be 10 digits.', false); }
      const special = id.startsWith('MNU') || id.startsWith('SAF');
      const ax = special ? { data: {}, error: '' } : readExtras('rs');
      if (ax.error) return rsMsg(ax.error, false);
      const f = Object.assign({
        title: (document.getElementById('rs-name').value.trim() || id).slice(0, 80),
        category: document.getElementById('rs-category').value,
        url: url,
        insta: document.getElementById('rs-insta').value.trim().slice(0, 200),
        whatsapp: wpClean
      }, ax.data);
      Object.keys(f).forEach(k => { if (!rsAllowed.includes(k)) delete f[k]; });   // server bhi whitelist check karta hai
      const btn = document.getElementById('rs-save-btn'); btn.disabled = true; btn.textContent = 'Saving...';
      try {
        await CFAPI.rs.save(id, f);
        rsMsg('Saved. You can keep editing or hand over the card.', true);
        const c = rsCardsList.find(x => x.id === id); if (c) { c.title = f.title || c.title; c.activated = true; }
      } catch (ex) {
        if (!rsSessionOver(ex)) { rsMsg((ex && ex.message) || 'Could not save.', false); if (ex && ex.apiCode === 'handed_over') setTimeout(loadRsPanel, 1500); }
      } finally { btn.disabled = false; btn.textContent = 'Save details'; }
    }

async function rsHandover() {
      if (!rsCur) return;
      const id = rsCur;
      if (!confirm('Hand over ' + id + ' to the shop?\n\nA new secret PIN will be created and shown only once. After this you can no longer see or change this card.')) return;
      const btn = document.getElementById('rs-handover-btn'); btn.disabled = true;
      try {
        const r = await CFAPI.rs.handover(id);
        const _vis = !!r.pin;
        ['ho-warn', 'ho-pin', 'ho-copy', 'ho-last'].forEach(x => document.getElementById(x).classList.toggle('hidden', !_vis));
        document.getElementById('ho-hidden-note').classList.toggle('hidden', _vis);
        document.getElementById('ho-done').textContent = _vis ? 'I have given the PIN to the shop' : 'Done';
        document.getElementById('ho-card').textContent = id;
        document.getElementById('ho-pin').textContent = r.pin || '';
        document.getElementById('ho-copy').textContent = 'Copy PIN';
        document.getElementById('modal-handover-pin').classList.remove('hidden');
      } catch (ex) {
        if (!rsSessionOver(ex)) { alert((ex && ex.message) || 'Could not hand over.'); loadRsPanel(); }
      } finally { btn.disabled = false; }
    }

function copyHandoverPin() {
      const pin = document.getElementById('ho-pin').textContent;
      const done = () => { document.getElementById('ho-copy').textContent = 'Copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pin).then(done, () => { const r = document.createRange(); r.selectNodeContents(document.getElementById('ho-pin')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.getElementById('ho-copy').textContent = 'Press and hold the PIN to copy'; });
      else { const r = document.createRange(); r.selectNodeContents(document.getElementById('ho-pin')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); done(); } catch (e) {} }
    }

function closeHandoverPin() {
      document.getElementById('ho-pin').textContent = '';          // PIN screen se hata do
      document.getElementById('modal-handover-pin').classList.add('hidden');
      loadRsPanel();
    }

let rsAdmList = [];

function rsAdmMsg(html, ok) { const m = document.getElementById('rsa-msg'); m.innerHTML = html; m.className = 'text-xs ' + (ok ? 'text-emerald-400' : 'text-rose-400'); }

async function rsAdmTestAlert() {
      try {
        const r = await CFAPI.adm.testAlert();
        if (!r.configured) rsAdmMsg('Alerts are not set up yet. ' + esc((r.errors || []).join(' | ')) + ' Add the Telegram secrets in Cloudflare first.', false);
        else if (r.sent >= 1) rsAdmMsg('Test alert sent (' + r.sent + ' of ' + r.channels + ' channel(s)). Check your Telegram / email.', r.sent === r.channels);
        else rsAdmMsg('Alert could not be sent. Reason: ' + esc((r.errors || []).join(' | ') || 'unknown') + '. Please check the token / chat ID / API key.', false);
      } catch (ex) { rsAdmMsg(esc((ex && ex.message) || 'Could not send.'), false); }
    }

function rsAdmGen(inputId) {
      const A = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
      const b = crypto.getRandomValues(new Uint32Array(14));
      document.getElementById(inputId).value = Array.from(b, x => A[x % A.length]).join('');
    }

let ptData = { name: 'Shri Sanwariya Seth ji', place: 'Mandphiya, Chittorgarh', pct: 5, basis: 'all', paid: [] };

const ptRs = (n) => 'Rs ' + (Math.round(Number(n) * 100) / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });

function ptMsg(t, good) { const m = document.getElementById('pt-msg'); if (!m) return; m.textContent = t || ''; m.className = 'text-xs mt-3 ' + (t ? (good ? 'text-emerald-400' : 'text-amber-300') : 'hidden'); }

async function loadPartner() {
      try { ptData = await CFAPI.adm.partnerGet(); ptMsg(''); } catch (e) { ptMsg((e && e.message) || 'Could not load saved settings. Showing defaults.', false); }
      renderPartner();
    }

function partnerRows() {
      const pct = Number(ptData.pct) || 0, rows = [];
      Object.keys(clientsMap).forEach(id => {
        const c = clientsMap[id] || {}, a = Number(c.amount);
        if (!isFinite(a) || a <= 0 || c.amount === '' || c.amount === null) return;
        if (!tags.some(t => t.id === id)) return;
        const counted = ptData.basis !== 'paid' || c.payStatus === 'paid';
        rows.push({ id, name: c.clientName || '', amount: a, status: c.payStatus || '', counted, share: counted ? Math.round(a * pct) / 100 : 0 });
      });
      return rows.sort((x, y) => (x.id < y.id ? -1 : 1));
    }

function renderPartner() {
      const d = ptData, rows = partnerRows(), counted = rows.filter(r => r.counted);
      const sales = counted.reduce((a, r) => a + r.amount, 0), share = Math.round(counted.reduce((a, r) => a + r.share, 0) * 100) / 100;
      const paid = (d.paid || []).reduce((a, p) => a + Number(p.amt || 0), 0), bal = Math.round((share - paid) * 100) / 100;
      const set = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
      set('pt-title', d.name); set('pt-place', d.place); set('pt-pct', (Number(d.pct) || 0) + '%');
      set('pt-sales', ptRs(sales)); set('pt-cnt', counted.length + ' card' + (counted.length === 1 ? '' : 's'));
      set('pt-share', ptRs(share)); set('pt-paid', ptRs(paid));
      const be = document.getElementById('pt-bal'); if (be) { be.textContent = bal >= 0 ? ptRs(bal) : ptRs(-bal) + ' given extra'; be.className = 'text-sm font-bold mt-1 ' + (bal > 0 ? 'text-rose-300' : 'text-emerald-400'); }
      const val = (id, v) => { const e = document.getElementById(id); if (e && document.activeElement !== e) e.value = v; };
      val('pt-in-name', d.name); val('pt-in-place', d.place); val('pt-in-pct', d.pct); val('pt-in-basis', d.basis || 'all');
      const dt = document.getElementById('pt-pay-date'); if (dt && !dt.value) dt.value = istDateKey(0);
      document.getElementById('pt-paid-body').innerHTML = (d.paid || []).length ? d.paid.slice().sort((a, b) => (a.d < b.d ? 1 : -1)).map(p => '<tr class="border-t border-slate-800"><td class="py-1.5 pr-2 text-slate-300 whitespace-nowrap">' + esc(p.d) + '</td><td class="py-1.5 pr-2 font-bold text-emerald-400 whitespace-nowrap">' + ptRs(p.amt) + '</td><td class="py-1.5 pr-2 text-slate-400">' + esc(p.note || '') + '</td><td class="py-1.5 text-right"><button type="button" onclick="delPartnerPayment(\'' + esc(p.id) + '\')" class="text-rose-400 hover:text-rose-300 text-[11px] font-bold">Delete</button></td></tr>').join('') : '<tr><td colspan="4" class="py-3 text-slate-500">Nothing noted yet.</td></tr>';
      document.getElementById('pt-cards-body').innerHTML = rows.length ? rows.map(r => '<tr class="border-t border-slate-800' + (r.counted ? '' : ' opacity-50') + '"><td class="py-1.5 pr-2 font-mono text-slate-300">' + esc(r.id) + '</td><td class="py-1.5 pr-2 text-slate-300">' + esc(r.name) + '</td><td class="py-1.5 pr-2 text-white whitespace-nowrap">' + ptRs(r.amount) + '</td><td class="py-1.5 pr-2 ' + (r.status === 'paid' ? 'text-emerald-400' : 'text-amber-400') + '">' + (r.status === 'paid' ? 'Paid' : r.status === 'pending' ? 'Pending' : '-') + '</td><td class="py-1.5 text-right font-bold text-amber-300 whitespace-nowrap">' + (r.counted ? ptRs(r.share) : 'not counted') + '</td></tr>').join('') : '<tr><td colspan="5" class="py-3 text-slate-500">No sale amounts yet. Open a card, enter the Amount under Client details and save.</td></tr>';
    }

async function ptSave(next, okMsg) {
      try { ptData = await CFAPI.adm.partnerSave(next); ptMsg(okMsg, true); } catch (e) { ptMsg((e && e.message) || 'Could not save. Please try again.', false); }
      renderPartner();
    }

function savePartnerSettings() {
      const pct = Number(document.getElementById('pt-in-pct').value);
      if (!isFinite(pct) || pct < 0 || pct > 100) { ptMsg('Share must be between 0 and 100.', false); return; }
      ptSave(Object.assign({}, ptData, { name: document.getElementById('pt-in-name').value.trim(), place: document.getElementById('pt-in-place').value.trim(), pct, basis: document.getElementById('pt-in-basis').value }), 'Saved.');
    }

function addPartnerPayment() {
      const d = document.getElementById('pt-pay-date').value, a = Math.round(Number(document.getElementById('pt-pay-amt').value));
      if (!d || !isFinite(a) || a <= 0) { ptMsg('Please enter a date and an amount.', false); return; }
      const paid = (ptData.paid || []).concat([{ id: 'p' + Date.now().toString(36), d, amt: a, note: document.getElementById('pt-pay-note').value.trim() }]);
      document.getElementById('pt-pay-amt').value = ''; document.getElementById('pt-pay-note').value = '';
      ptSave(Object.assign({}, ptData, { paid }), 'Added.');
    }

function delPartnerPayment(id) {
      if (!confirm('Delete this entry?')) return;
      ptSave(Object.assign({}, ptData, { paid: (ptData.paid || []).filter(p => p.id !== id) }), 'Deleted.');
    }

async function loadResellers() {
      try { rsAdmList = (await CFAPI.adm.list()).resellers || []; renderResellers(); }
      catch (ex) { rsAdmMsg(esc((ex && ex.message) || 'Could not load resellers.'), false); }
    }

function renderResellers() {
      const body = document.getElementById('rsa-body');
      if (!rsAdmList.length) { body.innerHTML = '<tr><td colspan="7" class="py-4 text-slate-500">No resellers yet.</td></tr>'; return; }
      body.innerHTML = rsAdmList.map(r => {
        const id = esc(r.id);
        const btn = (act, label, cls) => '<button type="button" data-act="' + act + '" data-id="' + id + '" class="rsa-act px-2 py-1 rounded-lg text-[10px] font-bold ' + cls + '">' + label + '</button>';
        return '<tr><td class="py-2 pr-3 font-mono font-bold text-sky-300">' + id + '</td><td class="py-2 pr-3 text-white">' + esc(r.name) + '</td><td class="py-2 pr-3">' + r.cards + '</td><td class="py-2 pr-3">' + r.handed + '</td>'
          + '<td class="py-2 pr-3 ' + (r.disabled ? 'text-rose-400' : 'text-emerald-400') + '">' + (r.disabled ? 'Disabled' : 'Active') + '</td>'
          + '<td class="py-2 pr-3">' + btn('showpin', r.showPin ? 'Yes (tap to hide)' : 'No (tap to show)', r.showPin ? 'bg-amber-600/80 text-white' : 'bg-slate-800 text-slate-200') + '</td>'
          + '<td class="py-2 text-right space-x-1 whitespace-nowrap">' + btn('assign', 'Assign cards', 'bg-indigo-600 text-white') + btn('unassign', 'Remove cards', 'bg-slate-800 text-slate-200') + btn('pw', 'Reset password', 'bg-slate-800 text-slate-200') + btn('toggle', r.disabled ? 'Enable' : 'Disable', 'bg-amber-600/80 text-white') + btn('del', 'Delete', 'bg-rose-700 text-white') + '</td></tr>';
      }).join('');
      body.querySelectorAll('.rsa-act').forEach(b => { b.onclick = () => rsAdmAct(b.dataset.act, b.dataset.id); });
    }

async function rsAdmCreate(e) {
      e.preventDefault();
      const id = document.getElementById('rsa-id').value.trim().toUpperCase(), name = document.getElementById('rsa-name').value.trim(), pw = document.getElementById('rsa-pw').value;
      if (!/^[A-Z0-9_-]{2,16}$/.test(id)) return rsAdmMsg('Reseller ID must be 2 to 16 letters or numbers, like R001.', false);
      if (!name) return rsAdmMsg('Please enter the reseller name.', false);
      if (pw.length < 10) return rsAdmMsg('Password must be at least 10 characters. Press Generate for a strong one.', false);
      if (rsAdmList.some(r => r.id === id)) return rsAdmMsg('This ID already exists. Choose another ID.', false);
      try {
        await CFAPI.adm.save(id, name, pw);
        rsAdmMsg('Created <b>' + esc(id) + '</b>. Password (copy it now, it cannot be seen again): <span class="font-mono text-white select-all">' + esc(pw) + '</span>', true);
        ['rsa-id', 'rsa-name', 'rsa-pw'].forEach(x => { document.getElementById(x).value = ''; });
        loadResellers();
      } catch (ex) { rsAdmMsg(esc((ex && ex.message) || 'Could not create.'), false); }
    }

function rsParseAssign(txt) {
      const t = String(txt || '').trim().toUpperCase();
      const m = /^([A-Z_-]*[A-Z]\d+)\s*(?:TO|-|–|—)\s*([A-Z_-]*[A-Z]\d+)$/.exec(t.replace(/\s+/g, ' ')) || /^([A-Z]+\d+)\s*(?:TO|-|–|—)\s*([A-Z]+\d+)$/.exec(t);
      if (m) return { from: m[1], to: m[2] };
      return { ids: t };
    }

async function rsAdmAct(act, id) {
      try {
        if (act === 'assign' || act === 'unassign') {
          const txt = prompt((act === 'assign' ? 'Assign cards to ' : 'Remove cards from ') + id + '.\n\nType a range like TAP101-TAP150, or card IDs separated by commas:');
          if (!txt) return;
          const body = rsParseAssign(txt);
          if (act === 'unassign') { await CFAPI.adm.unassign(id, body); rsAdmMsg('Removed those cards from <b>' + esc(id) + '</b> (cards already handed over are not touched).', true); }
          if (act === 'assign') {
            let r = await CFAPI.adm.assign(id, body);
            const other = (r.skipped || []).filter(x => /^assigned_to_/.test(x.why));
            let extra = '';
            if (other.length && confirm(other.length + ' card(s) already belong to another reseller (' + other.slice(0, 5).map(x => x.id).join(', ') + '). Move them to ' + id + ' too?')) {
              r = await CFAPI.adm.assign(id, Object.assign({ force: true }, body));
            }
            const why = (w) => w === 'not_found' ? 'not found' : w === 'handed_over' ? 'already handed over' : w.replace('assigned_to_', 'belongs to ');
            const sk = (r.skipped || []).map(x => x.id + ' (' + why(x.why) + ')');
            rsAdmMsg('Assigned ' + r.assigned + ' card(s) to <b>' + esc(id) + '</b>.' + (sk.length ? ' Skipped: ' + esc(sk.slice(0, 12).join(', ')) + (sk.length > 12 ? ' and ' + (sk.length - 12) + ' more' : '') : ''), true);
          }
        } else if (act === 'pw') {
          if (!confirm('Create a new password for ' + id + '? The old password and any logged-in session stop working.')) return;
          rsAdmGen('rsa-pw'); const pw = document.getElementById('rsa-pw').value;
          await CFAPI.adm.password(id, pw);
          document.getElementById('rsa-pw').value = '';
          rsAdmMsg('New password for <b>' + esc(id) + '</b> (copy it now): <span class="font-mono text-white select-all">' + esc(pw) + '</span>', true);
        } else if (act === 'showpin') {
          const r = rsAdmList.find(x => x.id === id);
          if (!(r && r.showPin) && !confirm('Let ' + id + ' see the shop PIN at handover? A reseller who knows the PIN could take over the card before the shop does. Only do this for resellers you fully trust.')) return;
          await CFAPI.adm.showPin(id, !(r && r.showPin));
          rsAdmMsg(esc(id) + ((r && r.showPin) ? ' will no longer see the shop PIN. You will get it on Telegram at each handover and send it to the shop.' : ' will now see the shop PIN at handover.'), true);
        } else if (act === 'toggle') {
          const r = rsAdmList.find(x => x.id === id);
          await CFAPI.adm.disable(id, !(r && r.disabled));
          rsAdmMsg(esc(id) + (r && r.disabled ? ' is active again.' : ' is disabled. Its login stops working immediately.'), true);
        } else if (act === 'del') {
          if (!confirm('Delete reseller ' + id + '? Cards not yet handed over become unassigned. Handed-over cards are not touched.')) return;
          await CFAPI.adm.del(id);
          rsAdmMsg(esc(id) + ' deleted.', true);
        }
        loadResellers();
      } catch (ex) { rsAdmMsg(esc((ex && ex.message) || 'Something went wrong.'), false); }
    }

function resellerBadgeHtml(tag) {
      let h = '';
      if (tag && tag.reseller) h += '<div class="text-[10px] font-sans font-bold text-sky-300 truncate">Reseller ' + esc(tag.reseller) + (tag.handedOverAt ? ' &bull; handed over' : '') + '</div>';
      if (tag && tag.upiPrev && Number(tag.upiPrev.until) > Date.now()) h += '<div class="mt-0.5 text-[10px] font-sans font-bold text-amber-300">' + (tag.upiPrev.mail ? 'New UPI waiting for shop email approval' : 'New UPI pending until ' + new Date(Number(tag.upiPrev.until)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) + ' (old one is live) <button type="button" onclick="adminUpiDecide(\'' + esc(tag.id) + '\',\'reject\')" class="ml-1 px-1.5 py-0.5 rounded bg-rose-600 text-white">Reject</button> <button type="button" onclick="adminUpiDecide(\'' + esc(tag.id) + '\',\'approve\')" class="ml-1 px-1.5 py-0.5 rounded bg-emerald-600 text-white">Approve now</button></div>';
      if (tag && tag.upiChanged) h += '<button type="button" onclick="adminAckUpi(\'' + esc(tag.id) + '\')" title="Click after you checked the new UPI ID" class="mt-0.5 px-1.5 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-[10px] font-sans font-bold text-rose-300">UPI changed' + (tag.upiChanged.by ? ' by ' + esc(tag.upiChanged.by) : '') + ' (tap to clear)</button>';
      return h;
    }

function refreshAdminLists() { try { renderTagsTable(); renderHubTable(); renderOneTable(); renderMenuTable(); renderSafTable(); } catch (e) {} lucide.createIcons(); }

async function adminAckUpi(id) {
      try {
        await CFAPI.adm.ackUpi(id);
        const t = tags.find(x => x.id === id); if (t) delete t.upiChanged;
        refreshAdminLists(); const c = tags.find(x => x.id === currentEditingId); if (c) renderResellerBox(c);
        showToast('UPI change marked as checked.');
      } catch (ex) { alert((ex && ex.message) || 'Could not update.'); }
    }

async function adminUpiDecide(id, act) {
      if (!confirm(act === 'reject' ? 'Reject the new UPI ID on ' + id + '? The old UPI ID stays.' : 'Approve the new UPI ID on ' + id + ' now?')) return;
      try {
        await CFAPI.adm.upiDecide(id, act);
        const t = tags.find(x => x.id === id);
        if (t) { if (act === 'reject' && t.upiPrev) t.upi = t.upiPrev.v; delete t.upiPrev; delete t.upiChanged; }
        refreshAdminLists(); if (t && currentEditingId === id) renderResellerBox(t);
        showToast(act === 'reject' ? 'New UPI rejected. Old UPI restored.' : 'New UPI approved.');
      } catch (ex) { alert((ex && ex.message) || 'Could not update.'); }
    }

function renderResellerBox(card) {
      const box = document.getElementById('edit-reseller-box'); if (!box) return;
      const _pend = !!(card && card.upiPrev && Number(card.upiPrev.until) > Date.now());
      const has = !!(card && (card.reseller || card.upiChanged || _pend));
      box.classList.toggle('hidden', !has);
      if (!has) return;
      const handed = !!card.handedOverAt;
      document.getElementById('edit-reseller-text').textContent = card.reseller
        ? 'Reseller ' + card.reseller + ' | ' + (handed ? 'Handed over to the shop (reseller has no access).' : 'Still with the reseller. The reseller cannot see the PIN.')
        : 'No reseller.';
      document.getElementById('edit-reopen-btn').classList.toggle('hidden', !(handed && card.reseller));
      document.getElementById('edit-ackupi-btn').classList.toggle('hidden', !card.upiChanged);
      document.getElementById('edit-upiyes-btn').classList.toggle('hidden', !_pend);
      document.getElementById('edit-upino-btn').classList.toggle('hidden', !_pend);
      if (_pend) document.getElementById('edit-reseller-text').textContent += ' | New UPI (' + card.upi + ') is ' + (card.upiPrev.mail ? 'waiting for the shop owner\'s email approval' : 'pending until ' + new Date(Number(card.upiPrev.until)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) + '. The old UPI (' + card.upiPrev.v + ') is live now.';
    }

async function adminReopen() {
      const id = currentEditingId; if (!id) return;
      if (!confirm('Give ' + id + ' back to the reseller for editing? The shop PIN stays the same.')) return;
      try {
        await CFAPI.adm.reopen(id);
        const t = tags.find(x => x.id === id); if (t) { delete t.handedOverAt; renderResellerBox(t); }
        refreshAdminLists(); showToast('Re-opened for reseller.');
      } catch (ex) { alert((ex && ex.message) || 'Could not re-open.'); }
    }

async function loadEditFeedback(card) {
      const box = document.getElementById('edit-feedback-box'), lst = document.getElementById('edit-feedback-list');
      if (!box || !lst) return;
      box.classList.add('hidden');
      const m = await adminFeedbackMap(true);
      if (currentEditingId !== card.id) return;
      const list = (m[card.editId || card.mainId || card.id] || m[card.id] || []).slice().reverse();
      if (!list.length) return;
      lst.innerHTML = fbHtml(list); box.classList.remove('hidden');
    }

function renderEditPerms(card) {
      const box = document.getElementById('edit-perms-box');
      if (!box) return;
      box.innerHTML = EDIT_GROUPS.map(g => {
        const on = !Array.isArray(card.editable) || g.keys.every(k => card.editable.includes(k));
        return `<label class="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer">
          <input type="checkbox" id="edit-perm-${g.id}" class="w-4 h-4 accent-indigo-500 rounded cursor-pointer" ${on ? 'checked' : ''}>
          <span>${g.label}</span></label>`;
      }).join('');
    }

function readEditPerms() {
      return EDIT_GROUPS.filter(g => document.getElementById(`edit-perm-${g.id}`)?.checked).flatMap(g => g.keys);
    }

const EXTRA_BLANK = Object.fromEntries(EXTRA_FIELDS.map(f => [f.key, ""]));

(function () { const sel = document.getElementById('se-festival'); if (sel) Object.keys(FESTIVALS).forEach(k => { const o = document.createElement('option'); o.value = k; o.textContent = FESTIVALS[k].name; sel.appendChild(o); }); })();

function festNote() {
      const sel = document.getElementById('se-festival'), n = document.getElementById('se-festival-note'), u = document.getElementById('se-festival-until'); if (!sel || !n) return;
      if (u) u.style.display = sel.value === 'auto' ? 'none' : '';
      if (sel.value !== 'auto') { n.textContent = ''; return; }
      const k = festAutoFor(istDateKey(0));
      n.textContent = (k ? 'Right now Auto shows: ' + FESTIVALS[k].name + '. ' : 'Right now no festival is near, so nothing is shown. ') + 'Calendar dates are loaded for 2027.';
    }

(function () { const sel = document.getElementById('se-festival'); if (sel) sel.addEventListener('change', festNote); })();

function switchTab(tab) {
      ['tags', 'hub-tags', 'one-tags', 'menu-tags', 'saf-tags', 'batch', 'qr-studio', 'resellers', 'partner', 'site-editor'].forEach(t => {
        document.getElementById(`tab-${t}`).classList.add('hidden');
        const navBtn = document.getElementById(`nav-btn-${t}`);
        if (navBtn) navBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition';
      });

      document.getElementById(`tab-${tab}`).classList.remove('hidden');
      const activeBtn = document.getElementById(`nav-btn-${tab}`);
      if (activeBtn) activeBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-slate-800 transition';

      currentListTab = tab;
      const _isList = ['tags', 'hub-tags', 'one-tags', 'menu-tags', 'saf-tags'].includes(tab);
      const _tb = document.getElementById('list-toolbar');
      if (_tb) _tb.classList.toggle('hidden', !_isList);
      if (_isList) { renderTagsTable(); renderHubTable(); renderOneTable(); renderMenuTable(); renderSafTable(); }
      if (tab === 'batch') renderStandees();
      if (tab === 'qr-studio') renderQrStudio();
      if (tab === 'resellers') loadResellers();
      if (tab === 'partner') loadPartner();
      lucide.createIcons();
    }

function setBatchDefaults(type) {
      document.getElementById('gen-type').value = type;
      handleGenTypeChange(type);
    }

function handleGenTypeChange(val) {
      const prefixInput = document.getElementById('gen-prefix');
      const printLabel = document.getElementById('print-sheet-label');

      if (val === 'saf') {
        prefixInput.value = 'SAF';
        if (printLabel) printLabel.innerText = 'Print Sheet: TapSpot SafeTag (SAF)';
      } else if (val === 'menu') {
        prefixInput.value = 'MNU';
        if (printLabel) printLabel.innerText = 'Print Sheet: Digital Menu Tiles (MNU)';
      } else if (val === 'one') {
        prefixInput.value = 'ONE';
        if (printLabel) printLabel.innerText = 'Print Sheet: All-in-One Blue Card (ONE)';
      } else if (val === 'hub') {
        prefixInput.value = 'HUB';
        if (printLabel) printLabel.innerText = 'Print Sheet: Connect With Us 3-in-1 (HUB)';
      } else {
        prefixInput.value = 'TAP';
        if (printLabel) printLabel.innerText = 'Print Sheet: Review Standees (TAP)';
      }
      renderStandees();
    }

function buildStandardCardRow(tag) {
      const isLinked = tag.url && tag.url.trim() !== "";
      const isAiPro = tag.aiEnabled === true;
      const tagRouteUrl = `${baseDomain}?card=${tag.id}`;
      const hasWp = Boolean(formatWhatsAppNumber(tag.whatsapp));
      const due7d = isSevenDaysDue(tag);

      const aiButtonHtml = isAiPro
        ? `<button onclick="toggleAiPlan('${tag.id}', true)" title="Click to turn OFF Smart Reviews" class="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-500/30 transition flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
            <span>SMART PRO (ON)</span>
           </button>`
        : `<button onclick="toggleAiPlan('${tag.id}', false)" title="Click to turn ON Smart Reviews" class="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-500 hover:text-white transition flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
            <span>BASIC (OFF)</span>
           </button>`;

      const isPremium = tag.premiumPage !== false;
      const premiumButtonHtml = isPremium
        ? `<button onclick="togglePremium('${tag.id}', true)" title="Click to turn OFF Premium Page" class="mt-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/40 hover:bg-amber-500/25 transition flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            <span>PREMIUM PAGE (ON)</span>
           </button>`
        : `<button onclick="togglePremium('${tag.id}', false)" title="Click to turn ON Premium Page" class="mt-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-500 hover:text-white transition flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
            <span>PREMIUM PAGE (OFF)</span>
           </button>`;

      const isGate = tag.privateGate === true;
      const gateButtonHtml = isGate
        ? `<button onclick="togglePrivateGate('${tag.id}', true)" title="Click to turn OFF 1-3★ Private Feedback" class="mt-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 transition flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>1-3★ PRIVATE (ON)</span>
           </button>`
        : `<button onclick="togglePrivateGate('${tag.id}', false)" title="Click to turn ON 1-3★ Private Feedback (Paid)" class="mt-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-500 hover:text-white transition flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
            <span>1-3★ PRIVATE (OFF)</span>
           </button>`;

      const welcomeBtnHtml = isLinked
        ? `<button onclick="sendClientWhatsApp('${tag.id}', 'welcome')" title="${hasWp ? 'Send 1-Click Welcome WhatsApp' : 'Add WhatsApp number first'}" class="px-2 py-1 rounded-lg text-[10px] font-sans font-bold inline-flex items-center gap-1 transition ${tag.welcomeSent ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30' : 'bg-emerald-600 hover:bg-emerald-500 text-white'}">
            <i data-lucide="message-circle" class="w-3 h-3"></i>
            <span>${tag.welcomeSent ? 'WA ✓' : 'Welcome'}</span>
           </button>`
        : '';

      const checkinBtnHtml = (isLinked && due7d)
        ? `<button onclick="sendClientWhatsApp('${tag.id}', 'checkin')" title="Send 7-Day Check-in on WhatsApp" class="px-2 py-1 rounded-lg text-[10px] font-sans font-bold inline-flex items-center gap-1 bg-amber-500 hover:bg-amber-400 text-slate-950 transition">
            <i data-lucide="clock" class="w-3 h-3"></i>
            <span>7d Due</span>
           </button>`
        : '';

      const billBtnHtml = `<button onclick="openBillModal('${tag.id}')" title="Create a bill image for this client" style="background:${tag.billSent ? '#0f172a' : '#0ea5e9'};color:${tag.billSent ? '#38bdf8' : '#04111a'};border:${tag.billSent ? '1px solid #0c4a6e' : '0'}" class="px-2 py-1 rounded-lg text-[10px] font-sans font-bold inline-flex items-center gap-1 transition"><span>${tag.billSent ? 'Bill \u2713' : 'Bill'}</span></button>`;

      const tr = document.createElement('tr');
      tr.className = "hover:bg-slate-800/40 transition";
      tr.innerHTML = `
        <td class="py-3 px-4 font-bold text-white flex items-center gap-2">
          <span class="w-2 h-2 rounded-full ${isLinked ? 'bg-emerald-400' : 'bg-amber-400'}"></span>
          <span>${tag.id}</span>
        </td>
        <td class="py-3 px-4 max-w-[200px] truncate text-slate-300">
          <div class="font-bold text-white truncate">${tag.title && tag.title !== tag.id ? esc(tag.title) : 'Not Linked'}</div>
          <div class="text-[10px] text-slate-400 truncate">${esc(tag.category || 'Auto-detect')}</div>
          ${adminInfoHtml(tag)}
        </td>
        <td class="py-3 px-4">${aiButtonHtml}${premiumButtonHtml}${gateButtonHtml}</td>
        <td class="py-3 px-4 font-mono text-emerald-400 font-bold bg-slate-950/40 rounded">${esc(getPin(tag))}</td>
        ${tapCellHtml(tag)}
        <td class="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
          ${welcomeBtnHtml}
          ${checkinBtnHtml}
          ${billBtnHtml}
          ${rowToolsHtml(tag.id)}<a href="${tagRouteUrl}" target="_blank" class="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 inline-block align-middle" rel="noopener noreferrer">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          </a>
          <button onclick="openEditModal('${tag.id}')" class="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-indigo-300 align-middle">
            <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
          </button>
          <button onclick="deleteTag('${tag.id}')" class="p-1.5 bg-slate-800 hover:bg-rose-900/50 rounded-lg text-rose-400 align-middle">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </td>
      `;
      return tr;
    }

function renderTagsTable() {
      const tbody = document.getElementById('tags-table-body');
      tbody.innerHTML = "";

      const reviewTags = applyListView(tags.filter(t => !t.id.startsWith('MNU') && !t.id.startsWith('HUB') && !t.id.startsWith('ONE') && !t.id.startsWith('SAF')), 'tags');

      if (reviewTags.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-6 text-slate-500">${emptyMsg('No TAP review standees registered yet.')}</td></tr>`;
        return;
      }

      reviewTags.forEach(tag => tbody.appendChild(buildStandardCardRow(tag)));
      lucide.createIcons();
    }

function renderHubTable() {
      const tbody = document.getElementById('hub-table-body');
      tbody.innerHTML = "";

      const hubTags = applyListView(tags.filter(t => t.id.startsWith('HUB')), 'hub-tags');

      if (hubTags.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-6 text-slate-500">${emptyMsg("No HUB 3-in-1 cards generated yet. Click 'Add HUB Batch' above.")}</td></tr>`;
        return;
      }

      hubTags.forEach(tag => tbody.appendChild(buildStandardCardRow(tag)));
      lucide.createIcons();
    }

function renderOneTable() {
      const tbody = document.getElementById('one-table-body');
      if (!tbody) return;
      tbody.innerHTML = "";
      const oneTags = applyListView(tags.filter(t => t.id.startsWith('ONE')), 'one-tags');
      if (oneTags.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-6 text-slate-500">${emptyMsg("Abhi koi ONE card nahi hai. Upar 'Add ONE Batch' dabao.")}</td></tr>`;
        return;
      }
      oneTags.forEach(tag => tbody.appendChild(buildStandardCardRow(tag)));
      lucide.createIcons();
    }

function renderSafTable() {
      const tbody = document.getElementById('saf-table-body');
      if (!tbody) return;
      tbody.innerHTML = "";

      const safTags = applyListView(tags.filter(t => t.id.startsWith('SAF')), 'saf-tags');
      if (safTags.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-6 text-slate-500">${emptyMsg("No SafeTag cards generated yet. Click 'Add SAF Batch' above.")}</td></tr>`;
        return;
      }

      safTags.forEach(tag => {
        const tagRouteUrl = `${baseDomain}?card=${tag.id}`;
        const hasWp = Boolean(formatWhatsAppNumber(tag.whatsapp));
        const tr = document.createElement('tr');
        tr.className = "hover:bg-slate-800/40 transition";
        tr.innerHTML = `
          <td class="py-3 px-4 font-bold text-orange-300 font-mono">${tag.id}</td>
          <td class="py-3 px-4 text-white font-sans font-bold">${(tag.title && tag.title !== tag.id) ? esc(tag.title) : '<span class="text-slate-500 font-normal">Not Activated</span>'}${adminInfoHtml(tag)}</td>
          <td class="py-3 px-4 font-mono ${hasWp ? 'text-emerald-400' : 'text-slate-500'}">${esc(tag.whatsapp || 'Pending')}</td>
          <td class="py-3 px-4 font-mono text-emerald-400 font-bold bg-slate-950/40 rounded">${esc(getPin(tag))}</td>
          ${tapCellHtml(tag)}
          <td class="py-3 px-4 text-right space-x-2">
            ${rowToolsHtml(tag.id)}<a href="${tagRouteUrl}" target="_blank" class="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 inline-block" rel="noopener noreferrer">
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </a>
            <button onclick="openEditModal('${tag.id}')" class="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-orange-300">
              <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="deleteTag('${tag.id}')" class="p-1.5 bg-slate-800 hover:bg-rose-900/50 rounded-lg text-rose-400">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </td>
        `;
        tbody.appendChild(tr);
      });
      lucide.createIcons();
    }

function renderMenuTable() {
      const tbody = document.getElementById('menu-table-body');
      tbody.innerHTML = "";

      const menuTags = applyListView(tags.filter(t => t.id.startsWith('MNU')), 'menu-tags');

      if (menuTags.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-6 text-slate-500">${emptyMsg("No menu tiles generated yet. Select 'Menu' in Bulk Generator.")}</td></tr>`;
        return;
      }

      menuTags.forEach(tag => {
        const tagRouteUrl = `${baseDomain}?menu=${tag.id}`;

        const tr = document.createElement('tr');
        tr.className = "hover:bg-slate-800/40 transition";
        tr.innerHTML = `
          <td class="py-3 px-4 font-bold text-amber-300 font-mono">${tag.id}</td>
          <td class="py-3 px-4 text-slate-300 font-mono font-bold">${tag.id}${adminInfoHtml(tag)}</td>
          <td class="py-3 px-4 max-w-[200px] truncate text-slate-400 font-mono">${tag.url ? esc(tag.url) : '<span class="text-amber-500/70 font-sans">Not Linked</span>'}</td>
          <td class="py-3 px-4 font-mono text-emerald-400 font-bold bg-slate-950/40 rounded">${esc(getPin(tag))}</td>
          ${tapCellHtml(tag)}
          <td class="py-3 px-4 text-right space-x-2">
            ${rowToolsHtml(tag.id)}<a href="${tagRouteUrl}" target="_blank" class="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 inline-block" rel="noopener noreferrer">
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </a>
            <button onclick="openEditModal('${tag.id}')" class="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-amber-300">
              <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="deleteTag('${tag.id}')" class="p-1.5 bg-slate-800 hover:bg-rose-900/50 rounded-lg text-rose-400">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </td>
        `;
        tbody.appendChild(tr);
      });
      lucide.createIcons();
    }

function handleBatchGenerate(e) {
      e.preventDefault();
      const typeSelect = document.getElementById('gen-type').value;
      const prefix = typeSelect === 'saf' ? 'SAF' : (typeSelect === 'menu' ? 'MNU' : (typeSelect === 'hub' ? 'HUB' : (typeSelect === 'one' ? 'ONE' : 'TAP')));
      const startNum = parseInt(document.getElementById('gen-start').value, 10) || 1;
      const count = parseInt(document.getElementById('gen-qty').value, 10) || 20;

      const batch = db.batch();
      let createdCount = 0;

      for (let i = 0; i < count; i++) {
        const num = startNum + i;
        const padded = String(num).padStart(3, '0');
        const id = `${prefix}${padded}`;

        if (!tags.some(t => t.id === id)) {
          const pin = generatePin();
          const docRef = db.collection(COLLECTION_NAME).doc(id);
          batch.set(db.collection(SECRETS_COLLECTION).doc(id), { pin: pin });
          
          batch.set(docRef, {
            url: "",
            insta: "",
            whatsapp: "",
            title: id,
            category: "Auto-detect from Business Name",
            aiEnabled: false,
            type: typeSelect,
            taps: 0,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          });
          createdCount++;
        }
      }

      if (createdCount === 0) {
        showToast("Tags in this range already exist!");
        return;
      }

      batch.commit().then(() => {
        showToast(`Batch of ${createdCount} ${prefix} cards generated!`);
      }).catch(err => alert("Error: " + err.message));
    }

function renderStandees() {
      const container = document.getElementById('standees-grid');
      container.innerHTML = "";

      const currentType = document.getElementById('gen-type') ? document.getElementById('gen-type').value : 'review';
      const printTheme = document.getElementById('print-theme') ? document.getElementById('print-theme').value : 'white';
      const isDarkCard = printTheme === 'black';
      const customTextVal = document.getElementById('print-custom-text') ? document.getElementById('print-custom-text').value.trim() : '';
      updatePrintSelCount();
      let itemsToPrint = getSeriesItems(currentType);
      if (printOnlySelected) itemsToPrint = itemsToPrint.filter(t => printSel.has(t.id));
      window.__qrScale = itemsToPrint.length > 60 ? 3 : (itemsToPrint.length > 24 ? 4 : 6);

      if (itemsToPrint.length === 0) {
        container.innerHTML = `<div class="no-print py-10 text-xs text-slate-500">No cards generated in this series yet. Generate a batch above to preview & print.</div>`;
        return;
      }

      itemsToPrint.forEach(item => {
        const qrId = `qr-${item.id}`;
        const isMenu = item.id.startsWith('MNU');
        const isHub = item.id.startsWith('HUB');
        const isOne = item.id.startsWith('ONE');
        const isSaf = item.id.startsWith('SAF');
        const scanUrl = `${baseDomain}?${isMenu ? 'menu' : 'card'}=${item.id}`;

        const card = document.createElement('div');

        if (isOne) {
          card.className = 'one-card my-3 mx-auto relative';
          card.style.width = '4.4in';
          try { const _cv = drawCardCanvas(item.id, cardThemeKey()); const _im = document.createElement('img'); _im.alt = item.id; _im.style.cssText = 'width:100%;display:block;border-radius:18px'; _im.src = _cv.toDataURL('image/png'); card.appendChild(_im); } catch (e) { card.textContent = item.id; }
        } else if (isSaf) {
          card.className = `saf-card ${isDarkCard ? 'bg-[#111318] text-white border-amber-500/60' : 'bg-white text-slate-900 border-slate-300'} rounded-[22px] border-2 shadow-xl relative flex flex-col justify-between items-center text-center overflow-hidden my-3 mx-auto`;
          card.style.width = "2.6in";
          card.style.height = "2.6in";
          card.innerHTML = `
            <div class="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-2 px-3">
              <div class="text-[9px] font-black tracking-widest uppercase">TAPSPOT SAFETAG</div>
              <div class="text-[8px] font-semibold opacity-90">WRONG PARKING • LOST & FOUND</div>
            </div>
            <div class="flex flex-col items-center justify-center flex-1 px-3 py-1.5">
              <div class="p-1.5 bg-white rounded-lg border ${isDarkCard ? 'border-amber-400/50' : 'border-slate-200'} shadow-sm">
                <div id="${qrId}"></div>
              </div>
              <p class="text-[8px] font-extrabold tracking-wide uppercase mt-1.5 ${isDarkCard ? 'text-amber-300' : 'text-slate-700'}">Scan or Tap to Contact Owner</p>
            </div>
            <div class="w-full py-1 px-3 border-t ${isDarkCard ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'} flex items-center justify-between text-[7px] font-bold">
              <span>${customTextVal || 'PRIVACY PROTECTED'}</span>
              <span class="font-mono">${item.id}</span>
            </div>
          `;
        } else if (isMenu) {
          card.className = "menu-card bg-slate-950 text-amber-100 rounded-[30px] border-2 border-amber-600/40 shadow-xl relative flex flex-col justify-between items-center text-center overflow-hidden my-3 mx-auto";
          card.style.width = "4.1in";
          card.style.height = "4.35in";

          card.innerHTML = `
            <div class="w-full bg-gradient-to-b from-amber-950 to-slate-950 pt-5 pb-4 px-4 text-amber-200 border-b border-amber-700/30">
              <span class="text-[11px] font-bold tracking-widest text-amber-400 uppercase">DIGITAL TABLE EXPERIENCE</span>
              <h3 class="font-serif-menu text-xl font-bold italic tracking-wide text-white mt-1">SCAN FOR MENU</h3>
            </div>

            <div class="my-3 p-2 rounded-2xl bg-white">
              <div id="${qrId}" class="w-[116px] h-[116px]"></div>
            </div>

            <div class="w-full pb-5 pt-1 px-4 flex flex-col items-center">
              <span class="text-[15px] font-mono font-black text-amber-400 tracking-widest uppercase">${item.id}</span>
              <p class="text-[11px] text-slate-400 mt-1">Tap or Scan camera to browse food & drinks</p>
              <span class="text-[9px] font-semibold tracking-wider text-amber-500/80 uppercase mt-1">${customTextVal || 'Powered by TapSpot'}</span>
            </div>
          `;
        } else if (isHub) {
          card.className = `hub-card ${isDarkCard ? 'bg-[#111318] text-white border-[#d4af37]/50' : 'bg-white text-slate-900 border-slate-300'} rounded-[24px] border shadow-xl relative flex flex-col justify-between items-center text-center overflow-hidden my-3 mx-auto`;
          card.style.width = "4.1in";
          card.style.height = "4.35in";

          const handStroke = isDarkCard ? "#e5c158" : "#0f172a";
          const phoneFill = isDarkCard ? "#111318" : "#ffffff";

          card.innerHTML = `
            ${isDarkCard ? `
              <svg viewBox="0 0 100 100" class="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-60">
                <path d="M 35 0 A 65 65 0 0 0 100 65" fill="none" stroke="#d4af37" stroke-width="1.5"/>
              </svg>
              <svg viewBox="0 0 100 100" class="absolute bottom-0 left-0 w-16 h-16 pointer-events-none opacity-60">
                <path d="M 0 35 A 65 65 0 0 1 65 100" fill="none" stroke="#d4af37" stroke-width="1.5"/>
              </svg>
            ` : ''}

            <!-- TOP HEADER -->
            <div class="w-full relative overflow-hidden pt-3.5 ${isDarkCard ? 'pb-2' : 'pb-7'} px-3 text-white flex flex-col items-center">
              ${isDarkCard ? '' : `
              <svg viewBox="0 0 280 105" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <linearGradient id="hub-sky-${item.id}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.55"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M0,0 L280,0 L280,96 Q140,114 0,98 Z" fill="url(#hub-sky-${item.id})"/>
                <path d="M0,0 L280,0 L280,88 Q140,106 0,90 Z" fill="#17469e"/>
              </svg>`}
              <div class="relative z-10 flex items-center gap-2.5 text-[#facc15] text-[20px] leading-none mb-1.5 drop-shadow-sm">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <h3 class="relative z-10 text-[25px] font-black tracking-wide uppercase leading-none text-white">
                ${isDarkCard ? 'CONNECT <span class="text-[#e5c158]">WITH US</span>' : 'CONNECT WITH US'}
              </h3>
              <p class="relative z-10 text-[11.5px] font-semibold ${isDarkCard ? 'text-slate-200' : 'text-blue-50'} mt-1.5 tracking-tight">Leave a Review • Message Us • Follow Us</p>
              <p class="relative z-10 text-[10px] font-medium ${isDarkCard ? 'text-slate-400' : 'text-blue-100'} mt-0.5">— Your support helps us grow! —</p>
            </div>

            <!-- 3-IN-1 LARGE SOCIAL & REVIEW ICONS ROW -->
            <div class="w-full px-3 py-1 grid grid-cols-3 items-start">
              <div class="flex flex-col items-center border-r ${isDarkCard ? 'border-slate-700' : 'border-sky-200'} px-1.5">
                <div class="w-14 h-14 rounded-full ${isDarkCard ? 'bg-slate-900/80 ring-1 ring-slate-600/70' : 'bg-white shadow-sm'} flex items-center justify-center mb-1.5">
                  <svg class="w-10 h-10" viewBox="0 0 48 48">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                  </svg>
                </div>
                <span class="text-[12px] font-extrabold ${isDarkCard ? 'text-white' : 'text-slate-900'} leading-tight">Google Review</span>
                <span class="text-[9.5px] ${isDarkCard ? 'text-slate-400' : 'text-slate-500'} leading-tight mt-0.5">Share your<br>experience</span>
              </div>

              <div class="flex flex-col items-center border-r ${isDarkCard ? 'border-slate-700' : 'border-sky-200'} px-1.5">
                <div class="w-14 h-14 rounded-full ${isDarkCard ? 'bg-[#22c55e]/90 ring-1 ring-emerald-400/50' : 'bg-[#22c55e] shadow-sm'} flex items-center justify-center mb-1.5">
                  <svg class="w-9 h-9 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.82.49 3.53 1.35 5L2 22l5.15-1.33A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.78 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.32-1.65-.62-2.9-1.26-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3s.74-2.12 1-2.41c.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.45.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.71.81 2 .95.29.14.48.22.55.34.07.12.07.69-.17 1.37z"/>
                  </svg>
                </div>
                <span class="text-[12px] font-extrabold ${isDarkCard ? 'text-white' : 'text-slate-900'} leading-tight">WhatsApp</span>
                <span class="text-[9.5px] ${isDarkCard ? 'text-slate-400' : 'text-slate-500'} leading-tight mt-0.5">Chat with us<br>instantly</span>
              </div>

              <div class="flex flex-col items-center px-1.5">
                <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white ${isDarkCard ? 'ring-1 ring-pink-400/40' : 'shadow-sm'} flex items-center justify-center mb-1.5">
                  <svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4.2"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                  </svg>
                </div>
                <span class="text-[12px] font-extrabold ${isDarkCard ? 'text-white' : 'text-slate-900'} leading-tight">Instagram</span>
                <span class="text-[9.5px] ${isDarkCard ? 'text-slate-400' : 'text-slate-500'} leading-tight mt-0.5">Follow for<br>updates & offers</span>
              </div>
            </div>

            <!-- BOTTOM TAP NFC + QR ROW -->
            <div class="w-full px-5 pb-2 pt-1 flex items-start justify-between gap-2">
              <div class="flex-1 flex flex-col items-center">
                <span class="text-[12px] font-black uppercase ${isDarkCard ? 'text-slate-100' : 'text-slate-900'} tracking-tight mb-1.5">TAP YOUR PHONE HERE</span>
                <div class="flex items-center justify-center">
                  <div class="w-[68px] h-[68px] rounded-full border-[2.5px] ${isDarkCard ? 'border-[#e5c158]' : 'border-slate-900'} flex items-center justify-center shrink-0">
                    <svg class="w-10 h-10 ${isDarkCard ? 'text-[#e5c158]' : 'text-slate-900'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                      <path d="M4.5 9.5a4.5 4.5 0 0 1 0 5"/>
                      <path d="M8 7.5a7.5 7.5 0 0 1 0 9"/>
                      <path d="M11.5 5.5a10.5 10.5 0 0 1 0 13"/>
                      <path d="M15 3.5a13.5 13.5 0 0 1 0 17"/>
                    </svg>
                  </div>
                  <svg class="w-[88px] h-[88px] -ml-3.5 relative z-10" viewBox="0 0 80 80" fill="none">
                    <!-- Hand palm/wrist behind & right -->
                    <path d="M26 52 L34 68 L56 60 L50 38" fill="${phoneFill}" stroke="${handStroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <!-- Phone body -->
                    <rect x="22" y="8" width="28" height="46" rx="4.5" fill="${phoneFill}" stroke="${handStroke}" stroke-width="2.6"/>
                    <!-- Top speaker -->
                    <line x1="32" y1="13" x2="40" y2="13" stroke="${handStroke}" stroke-width="2.2" stroke-linecap="round"/>
                    <!-- NFC waves inside phone -->
                    <path d="M30 24a8 8 0 0 1 12 0" stroke="${handStroke}" stroke-width="2.1" stroke-linecap="round"/>
                    <path d="M32.5 27.5a5 5 0 0 1 7 0" stroke="${handStroke}" stroke-width="2.1" stroke-linecap="round"/>
                    <text x="36" y="39" font-size="9.5" font-weight="900" text-anchor="middle" fill="${handStroke}">NFC</text>
                    <!-- 4 fingers gripping left edge -->
                    <path d="M22 20H17.5C15.8 20 14.5 21.3 14.5 23C14.5 24.7 15.8 26 17.5 26H22" fill="${phoneFill}" stroke="${handStroke}" stroke-width="2.3" stroke-linecap="round"/>
                    <path d="M22 26.5H17C15.3 26.5 14 27.8 14 29.5C14 31.2 15.3 32.5 17 32.5H22" fill="${phoneFill}" stroke="${handStroke}" stroke-width="2.3" stroke-linecap="round"/>
                    <path d="M22 33H17.5C15.8 33 14.5 34.3 14.5 36C14.5 37.7 15.8 39 17.5 39H22" fill="${phoneFill}" stroke="${handStroke}" stroke-width="2.3" stroke-linecap="round"/>
                    <path d="M22 39.5H18.5C17 39.5 15.8 40.7 15.8 42.2C15.8 43.7 17 44.8 18.5 44.8H22" fill="${phoneFill}" stroke="${handStroke}" stroke-width="2.3" stroke-linecap="round"/>
                    <!-- Thumb wrapping from right -->
                    <path d="M50 38 C53 35 52 29 47 29 C44 29 42 32 45 36 L50 44" fill="${phoneFill}" stroke="${handStroke}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </div>

              <div class="flex flex-col items-center">
                <span class="text-[12px] font-black uppercase ${isDarkCard ? 'text-slate-100' : 'text-slate-900'} tracking-tight mb-1.5">OR SCAN QR</span>
                <div class="${isDarkCard ? 'bg-[#111318]' : 'bg-white'}">
                  <div id="${qrId}" class="w-[104px] h-[104px]"></div>
                </div>
                <span class="text-[10px] font-mono font-extrabold ${isDarkCard ? 'text-slate-300' : 'text-slate-800'} mt-1">${item.id}</span>
              </div>
            </div>

            <!-- WHITE LABEL / CUSTOM TEXT AT BOTTOM -->
            <div class="w-full pb-2 text-center">
              <span class="text-[9.5px] font-bold tracking-wider ${isDarkCard ? 'text-slate-400' : 'text-slate-500'}">${customTextVal || 'Powered by TapSpot'}</span>
            </div>
          `;
        } else {
          card.className = `standee-card ${isDarkCard ? 'bg-slate-950 text-white border-amber-500/40' : 'bg-[#f8fafc] text-slate-900 border-slate-300'} rounded-[30px] border shadow-xl relative flex flex-col justify-between items-center text-center overflow-hidden my-3 mx-auto`;
          card.style.width = "4.1in";
          card.style.height = "4.35in";

          card.innerHTML = `
            <!-- TOP SECTION: HEADER + NON-OVERLAPPING GOOGLE G BADGE -->
            <div class="w-full flex flex-col items-center">
              <div class="w-full relative overflow-hidden pt-4 pb-10 px-4 text-white flex flex-col items-center">
                <svg viewBox="0 0 280 115" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
                  <path d="M0,0 L280,0 L280,82 Q140,122 0,88 Z" fill="#3b82f6"/>
                  <path d="M0,0 L280,0 L280,73 Q140,112 0,79 Z" fill="#1e2a78"/>
                </svg>

                <div class="relative z-10 flex items-center gap-2 text-[#facc15] text-[19px] leading-none mb-1.5 drop-shadow-sm">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p class="relative z-10 text-[13px] font-extrabold tracking-wide uppercase leading-snug text-white">
                  WE WOULD APPRECIATE<br>YOUR GOOGLE REVIEW
                </p>
              </div>

              <!-- PERFECT ROUND GOOGLE 'G' BADGE (CLEAR OF TEXT) -->
              <div style="width: 64px; height: 64px; min-width: 64px; min-height: 64px; border-radius: 9999px;"
                   class="relative -mt-7 z-20 mx-auto bg-white shadow-md border border-slate-200 flex items-center justify-center">
                <svg class="w-10 h-10" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
              </div>
            </div>

            <!-- MIDDLE ACTION ROW (CLEAN QR WITHOUT BORDER) -->
            <div class="w-full px-5 py-1 flex items-center justify-between">
              <div class="flex-1 flex flex-col items-center">
                <svg class="w-16 h-16 text-[#1e293b] mb-1" viewBox="0 0 64 64" fill="none">
                  <path d="M14 23C14 16 19 11 26 11" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
                  <path d="M18 24C18 19 21 16 26 16" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
                  <path d="M22 25C22 22 24 21 26 21" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
                  <rect x="26" y="19" width="16" height="26" rx="2.5" fill="#ffffff" stroke="#1e293b" stroke-width="2.3"/>
                  <line x1="32" y1="22" x2="36" y2="22" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>
                  <path d="M25 26H23C21.8 26 21 26.8 21 28C21 29.2 21.8 30 23 30H25" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
                  <path d="M25 31H22.5C21.3 31 20.5 31.8 20.5 33C20.5 34.2 21.3 35 22.5 35H25" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
                  <path d="M25 36H23C21.8 36 21 36.8 21 38C21 39.2 21.8 40 23 40H25" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
                  <path d="M26 43L31 53L43 48L41 34" stroke="#1e293b" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <div class="text-[13.5px] font-black uppercase ${isDarkCard ? 'text-white' : 'text-[#0f172a]'} leading-none tracking-tight">TAP</div>
                <div class="text-[11.5px] font-semibold ${isDarkCard ? 'text-slate-300' : 'text-slate-700'} leading-tight mt-0.5">your phone</div>
                <div class="w-8 h-[3px] bg-[#1e2a78] rounded-full mt-1"></div>
              </div>

              <span class="text-[12.5px] font-extrabold text-slate-600 px-2">OR</span>

              <div class="flex-1 flex flex-col items-center">
                <div class="p-1 bg-white rounded-xl">
                  <div id="${qrId}" class="w-[108px] h-[108px]"></div>
                </div>
                <div class="text-[13.5px] font-black uppercase ${isDarkCard ? 'text-white' : 'text-[#0f172a]'} leading-none tracking-tight mt-1">SCAN</div>
                <div class="text-[11.5px] font-semibold ${isDarkCard ? 'text-slate-300' : 'text-slate-700'} leading-tight mt-0.5">the QR code</div>
                <div class="w-8 h-[3px] bg-[#1e2a78] rounded-full mt-1"></div>
              </div>
            </div>

            <!-- FOOTER -->
            <div class="w-full pb-3.5 pt-1 px-4 flex flex-col items-center">
              <span class="text-[11.5px] font-mono font-extrabold ${isDarkCard ? 'text-amber-400' : 'text-slate-800'} uppercase tracking-widest">${item.id}</span>
              <p class="text-[11.5px] font-black uppercase tracking-wide ${isDarkCard ? 'text-white' : 'text-[#0f172a]'} mt-0.5">TAP TO RATE YOUR EXPERIENCE</p>
              <span class="text-[8.5px] font-bold tracking-widest text-slate-400 uppercase mt-0.5">${customTextVal || 'Powered by TapSpot'}</span>
            </div>
          `;
        }

        if (!printOnlySelected) {
          card.style.position = 'relative';
          const lab = document.createElement('label');
          lab.className = 'no-print absolute top-2 left-2 z-30 flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/90 border border-slate-600 text-[10px] font-bold text-white cursor-pointer';
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = printSel.has(item.id);
          cb.onchange = () => { if (cb.checked) printSel.add(item.id); else printSel.delete(item.id); updatePrintSelCount(); };
          lab.appendChild(cb);
          lab.appendChild(document.createTextNode('Print'));
          card.appendChild(lab);
        }

        container.appendChild(card);
        renderQR(qrId, scanUrl, isHub ? 104 : 108, isHub && isDarkCard);
      });
    }

function makeCrispQR(container, opts, cssSize) {
      const SCALE = window.__qrScale || 6;
      new QRCode(container, Object.assign({}, opts, { width: cssSize * SCALE, height: cssSize * SCALE }));
      container.querySelectorAll('canvas, img').forEach(el => {
        el.style.width = cssSize + 'px';
        el.style.height = cssSize + 'px';
      });
      // Asli library final image alag se banati hai; canvas ko chhupa rehne do
      container.querySelectorAll('canvas').forEach(c => { c.style.display = 'none'; });
      // Image ban jane ke baad canvas ki bhaari memory chhodo
      const im = container.querySelector('img');
      const cv = container.querySelector('canvas');
      if (im && cv) im.addEventListener('load', () => { cv.width = 1; cv.height = 1; }, { once: true });
    }

function renderQR(elementId, text, size = 108, invertDark = false) {
      const container = document.getElementById(elementId);
      if (!container) return;
      container.innerHTML = "";

      try {
        makeCrispQR(container, {
          text: text,
          colorDark: invertDark ? "#ffffff" : "#0f172a",
          colorLight: invertDark ? "#111318" : "#ffffff",
          correctLevel: QRCode.CorrectLevel.M
        }, size);
      } catch (err) {
        const encoded = encodeURIComponent(text);
        const img = document.createElement("img");
        img.src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}&margin=1`;
        img.style.width = `${size}px`;
        img.style.height = `${size}px`;
        img.className = "object-contain";
        container.appendChild(img);
      }
    }

function resetCardTaps() {
      if (!currentEditingId) return;
      document.getElementById('reset-card-id').textContent = currentEditingId;
      document.querySelectorAll('#modal-reset input[type=checkbox]').forEach(c => { c.checked = (c.value === 'taps' || c.value === 'feedback'); });
      document.getElementById('modal-reset').classList.remove('hidden');
    }

function resetSelectAll() { document.querySelectorAll('#modal-reset input[type=checkbox]').forEach(c => { c.checked = true; }); }

function closeResetModal() { document.getElementById('modal-reset').classList.add('hidden'); }

async function doResetCard() {
      const id = currentEditingId; if (!id) return;
      const body = {}; document.querySelectorAll('#modal-reset input[type=checkbox]').forEach(c => { if (c.checked) body[c.value] = true; });
      const keys = Object.keys(body);
      if (!keys.length) { showToast('Please tick at least one thing to remove.'); return; }
      const names = { taps: 'taps', feedback: 'feedback', details: 'card details', history: 'history', owner: 'owner PIN & email', reseller: 'reseller link', client: 'client record' };
      if (!confirm('Remove from ' + id + ': ' + keys.map(k => names[k]).join(', ') + '?\n\nThis cannot be undone.')) return;
      const btn = document.getElementById('reset-go-btn'); btn.disabled = true;
      try {
        const r = await CFAPI.adm.resetStats(id, body);
        closeResetModal();
        const heavy = keys.some(k => k !== 'taps' && k !== 'feedback');
        if (heavy) { showToast('Reset done. Reloading...'); setTimeout(() => location.reload(), 900); return; }
        const card = tags.find(t => t.id === id);
        if (body.taps) {
          if (card) { card.taps = 0; delete card.tapDays; delete card.lastTapAt; renderTapChart('edit-tap-chart', card); }
          document.getElementById('edit-modal-taps').innerText = '0 Taps';
        }
        if (body.feedback) { try { _fbMap = null; } catch (e) {} const fbx = document.getElementById('edit-feedback-box'); if (fbx) fbx.classList.add('hidden'); }
        try { refreshAdminLists(); } catch (e) {}
        showToast('Reset done.');
      } catch (err) { console.error(err); showToast('Reset failed. Please try again.'); }
      finally { btn.disabled = false; }
    }

function openEditModal(cardId) {
      currentEditingId = cardId;
      const card = tags.find(t => t.id === cardId);
      if (!card) return;

      const isMenu = card.id.startsWith('MNU');
      const isSaf = card.id.startsWith('SAF');
      document.getElementById('edit-modal-id').innerText = card.id;
      document.getElementById('edit-modal-taps').innerText = `${card.taps || 0} Taps`;
      document.getElementById('edit-input-ai').checked = card.aiEnabled === true;
      { const _sm = document.getElementById('edit-input-starmode'); if (_sm) _sm.value = card.starMode || ''; const _rs = document.getElementById('edit-input-reviewstyle'); if (_rs) _rs.value = card.reviewStyle || ''; }
      document.getElementById('edit-input-name').value = (card.title && card.title !== card.id) ? card.title : "";
      document.getElementById('edit-input-category').value = card.category || "Auto-detect from Business Name";
      document.getElementById('edit-input-url').value = card.url || "";
      document.getElementById('edit-input-insta').value = card.insta || "";
      document.getElementById('edit-input-wp').value = card.whatsapp || "";
      { const _ae = document.getElementById('edit-input-alertemail'); if (_ae) { _ae.value = card.alertEmail || '';
          let _as = document.getElementById('edit-email-status');
          if (!_as) { _as = document.createElement('p'); _as.id = 'edit-email-status'; _as.className = 'text-[10px] mt-1'; _ae.parentNode.appendChild(_as); }
          if (!card.alertEmail) { _as.textContent = 'No email. UPI changes by the shop use the 30-minute delay.'; _as.className = 'text-[10px] mt-1 text-slate-400'; }
          else if (card.emailVerified === true) { _as.textContent = 'Verified. UPI changes by the shop or reseller need this email\'s approval.' + (card.emailPending ? ' A change of this email is waiting for the owner\'s approval.' : ''); _as.className = 'text-[10px] mt-1 text-emerald-400'; }
          else { _as.textContent = 'Not verified (set by the shop owner). Saving it here as admin marks it verified.'; _as.className = 'text-[10px] mt-1 text-amber-400'; } } }
      { const _p = getPin(card); document.getElementById('edit-input-pin').value = _p === '—' ? '' : _p; }
      {
        document.getElementById('edit-input-main').value = card.mainId || '';
        document.getElementById('edit-input-children').value = '';
        const _kids = tags.filter(t => t.mainId === card.id).map(t => t.id);
        document.getElementById('edit-children-info').textContent = _kids.length ? ('Abhi jude hue (' + _kids.length + '): ' + _kids.join(', ')) : 'Abhi koi card is se jude nahi hain.';
        const _ln = document.getElementById('edit-link-note');
        _ln.textContent = card.mainId ? ('Ye card ' + card.mainId + ' se juda hai. Is card ke naam/links yahan se use nahi hote; ' + card.mainId + ' me badlo.') : '';
        _ln.classList.toggle('hidden', !card.mainId);
        document.getElementById('edit-group-link').style.display = (isMenu || isSaf) ? 'none' : 'block';
      }

      document.getElementById('edit-group-ai').style.display = (isMenu || isSaf) ? 'none' : 'flex';
      document.getElementById('edit-group-privategate').style.display = (isMenu || isSaf) ? 'none' : 'flex';
      document.getElementById('edit-input-privategate').checked = card.privateGate === true;
      document.getElementById('edit-group-premium').style.display = (isMenu || isSaf) ? 'none' : 'flex';
      document.getElementById('edit-input-premium').checked = card.premiumPage !== false;
      document.getElementById('edit-group-theme').style.display = (isMenu || isSaf) ? 'none' : 'block';
      document.getElementById('edit-input-theme').value = HUB_THEMES[card.hubTheme] ? card.hubTheme : 'gold';
      document.getElementById('edit-input-proof').checked = card.showTapProof !== false;
      document.getElementById('edit-input-qrdl').checked = card.showQrDownload !== false;
      document.getElementById('edit-group-bizname').style.display = isMenu ? 'none' : 'block';
      document.getElementById('edit-group-category').style.display = (isMenu || isSaf) ? 'none' : 'block';
      document.getElementById('edit-group-insta').style.display = (isMenu || isSaf) ? 'none' : 'block';
      document.getElementById('edit-group-wp').style.display = isMenu ? 'none' : 'block';
      document.getElementById('edit-group-extra').style.display = (isMenu || isSaf) ? 'none' : 'block';
      fillExtras('edit', card);
      document.getElementById('edit-group-perms').style.display = (isMenu || isSaf) ? 'none' : 'block';
      renderEditPerms(card);
      fillClientFields(card.id);
      renderHistory(card);
      loadEditFeedback(card);
      renderTapChart('edit-tap-chart', card);
      const editUrlEl = document.getElementById('edit-input-url');
      if (editUrlEl) {
        editUrlEl.type = isSaf ? 'text' : 'url';
        editUrlEl.placeholder = isSaf ? 'Emergency Call Number (Optional)' : 'https://...';
      }

      document.getElementById('modal-edit').classList.remove('hidden');
      lucide.createIcons();
    }

function closeEditModal() {
      document.getElementById('modal-edit').classList.add('hidden');
    }

function handleEditSubmit(e) {
      e.preventDefault();
      if (!currentEditingId) return;

      const _newPin = document.getElementById('edit-input-pin').value.trim();
      if (!/^\d{6}$/.test(_newPin)) {
        alert("PIN 6 digit ka hona chahiye (sirf numbers).");
        return;
      }

      const _client = readClientFields();
      if (_client.error) {
        alert(_client.error);
        return;
      }

      const _exSpecial = currentEditingId.startsWith('MNU') || currentEditingId.startsWith('SAF');
      const _ex = _exSpecial ? { data: {}, error: "" } : readExtras('edit');
      if (_ex.error) {
        alert(_ex.error);
        return;
      }

      // ---- Linked cards validation ----
      const _selfId = currentEditingId;
      let _mainVal = '';
      let _kids = [];
      if (!_exSpecial) {
        const _isLinkable = (id) => !id.startsWith('MNU') && !id.startsWith('SAF') && id !== 'SITE_CONFIG';
        const _mainRaw = document.getElementById('edit-input-main').value.trim();
        const _kidsRaw = document.getElementById('edit-input-children').value.trim();
        _kids = Array.from(new Set(_kidsRaw.split(/[\s,;]+/).map(x => x.trim()).filter(Boolean)));
        if (_mainRaw) {
          const _mt = tags.find(t => t.id === _mainRaw);
          if (!_mt || !_isLinkable(_mainRaw)) { alert('Main card ID "' + _mainRaw + '" nahi mili. ID bilkul sahi likho (jaise TAP101).'); return; }
          if (_mainRaw === _selfId) { alert('Card apne aap se nahi jud sakta.'); return; }
          if (_mt.mainId) { alert(_mainRaw + ' khud kisi aur card se juda hai. Chain nahi chalti, seedha asli main card ID likho.'); return; }
          if (tags.some(t => t.mainId === _selfId)) { alert('Is card se dusre cards jude hain, isliye ise kisi aur se nahi jod sakte. Pehle unhe alag karo.'); return; }
          if (_kids.length) { alert('Ek hi baar me ya to Main Card ID bharo ya cards jodo, dono nahi.'); return; }
          _mainVal = _mainRaw;
        }
        if (_kids.length) {
          if (_kids.length > 400) { alert('Ek baar me 400 se zyada card nahi jod sakte.'); return; }
          const _selfCard = tags.find(t => t.id === _selfId);
          if (_selfCard && _selfCard.mainId) { alert('Ye card khud ' + _selfCard.mainId + ' se juda hai, ise main nahi bana sakte.'); return; }
          for (const k of _kids) {
            if (!tags.find(t => t.id === k) || !_isLinkable(k)) { alert('Card "' + k + '" nahi mila. IDs check karo.'); return; }
            if (k === _selfId) { alert('Card ko apne aap se nahi jod sakte.'); return; }
            if (tags.some(t => t.mainId === k)) { alert(k + ' khud kisi ka main hai, ise kisi se nahi jod sakte.'); return; }
          }
          const _moved = _kids.filter(k => { const t = tags.find(x => x.id === k); return t && t.mainId && t.mainId !== _selfId; });
          if (_moved.length && !confirm(_moved.length + ' card pehle kisi aur main card se jude the (' + _moved.slice(0, 5).join(', ') + '). Unhe is card se jodna hai?')) return;
        }
      }

      const _curCard = tags.find(t => t.id === currentEditingId) || {};
      const _editPayload = {
        aiEnabled: document.getElementById('edit-input-ai').checked,
        starMode: (document.getElementById('edit-input-starmode') || {}).value || '',
        reviewStyle: (document.getElementById('edit-input-reviewstyle') || {}).value || '',
        privateGate: document.getElementById('edit-input-privategate').checked,
        premiumPage: document.getElementById('edit-input-premium').checked,
        hubTheme: document.getElementById('edit-input-theme').value,
        showTapProof: document.getElementById('edit-input-proof').checked,
        showQrDownload: document.getElementById('edit-input-qrdl').checked,
        ...(_exSpecial ? {} : { mainId: _mainVal ? _mainVal : firebase.firestore.FieldValue.delete() }),
        title: document.getElementById('edit-input-name').value.trim() || currentEditingId,
        category: document.getElementById('edit-input-category').value,
        url: document.getElementById('edit-input-url').value.trim(),
        insta: document.getElementById('edit-input-insta').value.trim(),
        whatsapp: document.getElementById('edit-input-wp').value.trim(),
        ..._ex.data,
        ...(_exSpecial ? {} : { editable: readEditPerms() })
      };
      { const _ck = changedKeys(_curCard, _editPayload).slice(0, 20);
        if (_ck.length) _editPayload.history = [...(Array.isArray(_curCard.history) ? _curCard.history : []), { t: Date.now(), by: 'admin', k: _ck }].slice(-25); }
      db.collection(COLLECTION_NAME).doc(currentEditingId).update(_editPayload).then(() => db.collection(SECRETS_COLLECTION).doc(_selfId).set({ pin: _newPin }, { merge: true }))
      .then(() => {
        if (!_kids.length) return;
        const _b = db.batch();
        _kids.forEach(k => _b.update(db.collection(COLLECTION_NAME).doc(k), { mainId: _selfId }));
        return _b.commit();
      })
      .then(() => saveClientData(_selfId, _client.data))
      .then(() => { const _ae = document.getElementById('edit-input-alertemail'); const _ev = _ae ? _ae.value.trim() : ''; return (_ae && _ev !== (_curCard.alertEmail || '')) ? CFAPI.adm.setEmail(_selfId, _ev) : null; })
      .then(() => {
        closeEditModal();
        showToast("Card updated!");
      }).catch(err => alert(err.message));
    }

function unlinkActiveTag() {
      if (!currentEditingId) return;

      db.collection(COLLECTION_NAME).doc(currentEditingId).update({
        url: "",
        insta: "",
        whatsapp: "",
        aiEnabled: false,
        welcomeSent: false,
        checkinSent: false,
        ...EXTRA_BLANK
      }).then(() => {
        closeEditModal();
        showToast("Card reset to setup mode.");
      }).catch(err => alert(err.message));
    }

function deleteTag(cardId) {
      if (!confirm(`Are you sure you want to delete ${cardId}?`)) return;

      Promise.all([
        db.collection(COLLECTION_NAME).doc(cardId).delete(),
        db.collection(SECRETS_COLLECTION).doc(cardId).delete(),
        db.collection(CLIENTS_COLLECTION).doc(cardId).delete()
      ]).then(() => {
        showToast("Card deleted.");
      }).catch(err => alert(err.message));
    }

let customQrBgDataUrl = "";

function handleQrBgUpload(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        customQrBgDataUrl = ev.target.result;
        renderQrStudio();
        showToast("Design loaded! Adjust X, Y & Size sliders.");
      };
      reader.readAsDataURL(file);
    }

function printQrStudio() {
      document.body.classList.add('printing-qr-studio');
      renderQrStudio();
      setTimeout(() => {
        window.print();
        setTimeout(() => document.body.classList.remove('printing-qr-studio'), 500);
      }, 350);
    }

function renderQrStudio() {
      const grid = document.getElementById('qr-studio-grid');
      if (!grid) return;
      grid.innerHTML = "";

      const series = document.getElementById('qr-studio-series') ? document.getElementById('qr-studio-series').value : 'review';
      const colorMode = document.getElementById('qr-studio-color') ? document.getElementById('qr-studio-color').value : 'dark';
      const showId = document.getElementById('qr-show-id') ? document.getElementById('qr-show-id').checked : true;
      const posX = document.getElementById('qr-pos-x') ? document.getElementById('qr-pos-x').value : 62;
      const posY = document.getElementById('qr-pos-y') ? document.getElementById('qr-pos-y').value : 54;
      const qrSize = parseInt(document.getElementById('qr-size') ? document.getElementById('qr-size').value : 105, 10);

      if (document.getElementById('qr-val-x')) document.getElementById('qr-val-x').innerText = `${posX}%`;
      if (document.getElementById('qr-val-y')) document.getElementById('qr-val-y').innerText = `${posY}%`;
      if (document.getElementById('qr-val-size')) document.getElementById('qr-val-size').innerText = `${qrSize}px`;

      const rangeStart = parseInt(document.getElementById('qr-range-start') ? document.getElementById('qr-range-start').value : '', 10);
      const rangeEnd = parseInt(document.getElementById('qr-range-end') ? document.getElementById('qr-range-end').value : '', 10);

      const items = tags.filter(t => {
        const matchesSeries = series === 'saf'
          ? t.id.startsWith('SAF')
          : (series === 'menu' ? t.id.startsWith('MNU') : (series === 'one' ? t.id.startsWith('ONE') : series === 'hub' ? t.id.startsWith('HUB') : (!t.id.startsWith('MNU') && !t.id.startsWith('HUB') && !t.id.startsWith('ONE') && !t.id.startsWith('SAF'))));
        if (!matchesSeries) return false;
        const numMatch = t.id.match(/\d+/);
        const cardNum = numMatch ? parseInt(numMatch[0], 10) : 0;
        if (!isNaN(rangeStart) && cardNum < rangeStart) return false;
        if (!isNaN(rangeEnd) && cardNum > rangeEnd) return false;
        return true;
      });

      window.__qrScale = items.length > 60 ? 3 : (items.length > 24 ? 4 : 6);
      if (items.length === 0) {
        grid.innerHTML = `<div class="no-print py-10 text-xs text-slate-500">No cards found in this series. Generate a batch first.</div>`;
        return;
      }

      const isWhiteQr = colorMode === 'white-transparent';
      const hasWhiteBox = colorMode === 'dark';

      items.forEach(item => {
        const qrId = `custom-qr-${item.id}`;
        const isMenu = item.id.startsWith('MNU');
        const scanUrl = `${baseDomain}?${isMenu ? 'menu' : 'card'}=${item.id}`;

        const card = document.createElement('div');
        card.className = "custom-qr-card bg-white rounded-[24px] border border-slate-300 shadow-xl relative overflow-hidden my-3 mx-auto flex items-center justify-center";
        card.style.width = "4.1in";
        card.style.height = "4.35in";

        if (customQrBgDataUrl) {
          card.style.backgroundImage = `url(${customQrBgDataUrl})`;
          card.style.backgroundSize = "cover";
          card.style.backgroundPosition = "center";
        } else {
          card.innerHTML = `<div class="no-print text-xs text-slate-400 font-semibold px-6">Upload your Canva/Photoshop card design above to preview</div>`;
        }

        const overlay = document.createElement('div');
        overlay.style.position = "absolute";
        overlay.style.left = `${posX}%`;
        overlay.style.top = `${posY}%`;
        overlay.style.transform = "translate(-50%, -50%)";
        overlay.className = `flex flex-col items-center ${hasWhiteBox ? 'bg-white p-1.5 rounded-xl shadow-sm' : ''}`;

        const qrDiv = document.createElement('div');
        qrDiv.id = qrId;
        qrDiv.style.width = `${qrSize}px`;
        qrDiv.style.height = `${qrSize}px`;
        overlay.appendChild(qrDiv);

        if (showId) {
          const idTag = document.createElement('span');
          idTag.className = `text-[10px] font-mono font-extrabold mt-1 ${isWhiteQr ? 'text-white' : 'text-slate-900'}`;
          idTag.innerText = item.id;
          overlay.appendChild(idTag);
        }

        card.appendChild(overlay);
        grid.appendChild(card);

        const qrContainer = document.getElementById(qrId);
        if (qrContainer) {
          makeCrispQR(qrContainer, {
            text: scanUrl,
            colorDark: isWhiteQr ? "#ffffff" : "#0f172a",
            colorLight: hasWhiteBox ? "#ffffff" : "rgba(0,0,0,0)",
            correctLevel: QRCode.CorrectLevel.M
          }, qrSize);
        }
      });
    }

let __siteHeroUploadedData = "";

let __galData = ['', '', ''];

function populateSiteEditorForm(cfg) {
      const c = cfg || {};
      const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      populateGalleryEditor(c);
      setV('se-festival', (FESTIVALS[c.festivalTheme] || c.festivalTheme === 'auto') ? c.festivalTheme : ''); try { festNote(); } catch (e) {} setV('se-festival-until', c.festivalUntil || '');
      setV('se-star-default', c.starModeDefault === 'empty' ? 'empty' : 'pre5');
      setV('se-review-style', (c.reviewStyleDefault === 'ai' || c.reviewStyleDefault === 'combo') ? c.reviewStyleDefault : 'classic');
      setV('se-hero-badge', c.heroBadge || 'NTAG213 NFC + Dynamic QR • Built in Jaipur');
      setV('se-whatsapp', c.whatsapp || WHATSAPP_NUMBER);
      setV('se-hero-title', c.heroTitle || 'More Google reviews, one tap at a time.');
      setV('se-hero-sub', c.heroSub || 'Keep TapSpot on your counter or table. Your customer taps their phone (or scans the QR) and your Google review page, UPI QR, WiFi & socials open instantly — zero monthly fees, lifetime free.');
      setV('se-offer-title', c.offerTitle || 'Story Bonus: 1 Free SafeTag');
      setV('se-offer-desc', c.offerDesc || 'Post a 15-second Instagram story or reel with your TapSpot card and tag us to get 1 TapSpot SafeTag completely free!');
      setV('se-p-review', c.priceReview || PRODUCTS[0].price);
      setV('se-p-hub', c.priceHub || PRODUCTS[1].price);
      setV('se-p-menu', c.priceMenu || PRODUCTS[2].price);
      setV('se-p-safetag', c.priceSafetag || PRODUCTS[3].price);
      setV('se-b-1', c.b1 || BUNDLES[0].price);
      setV('se-b-2', c.b2 || BUNDLES[1].price);
      setV('se-b-3', c.b3 || BUNDLES[2].price);
      setV('se-b-5', c.b5 || BUNDLES[3].price);

      const prev = document.getElementById('se-hero-preview');
      const clr = document.getElementById('se-hero-clear');
      const urlEl = document.getElementById('se-hero-url');
      if (c.heroImg && c.heroImg.startsWith('data:image/')) {
        __siteHeroUploadedData = c.heroImg;
        if (urlEl) urlEl.value = '';
        if (prev) { prev.src = c.heroImg; prev.classList.remove('hidden'); }
        if (clr) clr.classList.remove('hidden');
      } else {
        __siteHeroUploadedData = '';
        if (urlEl) urlEl.value = c.heroImg || '';
        if (prev) prev.classList.add('hidden');
        if (clr) clr.classList.add('hidden');
      }
    }

function populateGalleryEditor(c) {
      const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      setV('se-demo-id', typeof c.demoCardId === 'string' ? c.demoCardId : 'TAP001');
      setV('se-gal-title', c.galTitle || '');
      setV('se-gal-sub', c.galSub || '');
      setV('se-gal-video', c.galVideo || '');
      for (let i = 1; i <= GAL_N; i++) {
        const v = c['gal' + i + 'Img'] || '';
        const isData = v.startsWith('data:image/');
        __galData[i - 1] = isData ? v : '';
        setV('se-gal' + i + '-url', isData ? '' : v);
        setV('se-gal' + i + '-cap', c['gal' + i + 'Cap'] || '');
        const fileEl = document.getElementById('se-gal' + i + '-file');
        if (fileEl) fileEl.value = '';
        const prev = document.getElementById('se-gal' + i + '-preview');
        const clr = document.getElementById('se-gal' + i + '-clear');
        if (prev) { if (isData) { prev.src = v; prev.classList.remove('hidden'); } else prev.classList.add('hidden'); }
        if (clr) clr.classList.toggle('hidden', !isData);
      }
    }

async function handleGalUpload(i, e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      try {
        // 3 photos + hero ek hi document me jaate hain (limit ~1MB), isliye har gallery photo chhoti rakhte hain
        const dataUrl = await fileToDataUrl(f, 900, 'image/jpeg', 150000);
        __galData[i - 1] = dataUrl;
        document.getElementById('se-gal' + i + '-url').value = '';
        const prev = document.getElementById('se-gal' + i + '-preview');
        prev.src = dataUrl;
        prev.classList.remove('hidden');
        document.getElementById('se-gal' + i + '-clear').classList.remove('hidden');
        showToast('Photo ' + i + ' ready! Niche Save dabao.');
      } catch (err) {
        showToast(err.message || 'Photo upload nahi hui.');
      }
    }

function clearGal(i) {
      __galData[i - 1] = '';
      document.getElementById('se-gal' + i + '-url').value = '';
      document.getElementById('se-gal' + i + '-file').value = '';
      document.getElementById('se-gal' + i + '-preview').classList.add('hidden');
      document.getElementById('se-gal' + i + '-clear').classList.add('hidden');
      window.__seDirty = true;
    }

async function handleSiteHeroUpload(e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      try {
        const dataUrl = await fileToDataUrl(f, 900, 'image/jpeg');
        __siteHeroUploadedData = dataUrl;
        document.getElementById('se-hero-url').value = '';
        const prev = document.getElementById('se-hero-preview');
        prev.src = dataUrl;
        prev.classList.remove('hidden');
        document.getElementById('se-hero-clear').classList.remove('hidden');
        showToast('Photo ready! Niche Save dabao.');
      } catch (err) {
        showToast(err.message || 'Photo upload nahi hui.');
      }
    }

function clearSiteHeroImg() {
      __siteHeroUploadedData = '';
      document.getElementById('se-hero-url').value = '';
      document.getElementById('se-hero-file').value = '';
      document.getElementById('se-hero-preview').classList.add('hidden');
      document.getElementById('se-hero-clear').classList.add('hidden');
    }

function saveSiteConfig(e) {
      e.preventDefault();
      const val = (id) => document.getElementById(id).value.trim();
      const urlVal = val('se-hero-url');

      // WhatsApp number: sirf digits, 10 digit ho to 91 laga do
      let wa = val('se-whatsapp').replace(/[^0-9]/g, '');
      if (wa.length === 10) wa = '91' + wa;
      if (wa.length < 11 || wa.length > 15) { showToast('WhatsApp number sahi nahi hai (91 ke saath, jaise 917665219980).'); return; }

      const demoId = val('se-demo-id');
      if (demoId && !/^[A-Za-z0-9_-]{3,24}$/.test(demoId)) { showToast('Demo card ID sahi nahi hai (jaise TAP001).'); return; }

      // Price khali/galat ho to maujooda price hi rahe (pehle 1199 jaisi purani value chali jaati thi)
      const num = (id, cur) => { const n = Number(document.getElementById(id).value); return n > 0 ? n : cur; };

      const payload = {
        heroBadge: val('se-hero-badge'),
        whatsapp: wa,
        heroTitle: val('se-hero-title'),
        heroSub: val('se-hero-sub'),
        heroImg: __siteHeroUploadedData || urlVal || '',
        offerTitle: val('se-offer-title'),
        offerDesc: val('se-offer-desc'),
        priceReview: num('se-p-review', PRODUCTS[0].price),
        priceHub: num('se-p-hub', PRODUCTS[1].price),
        priceMenu: num('se-p-menu', PRODUCTS[2].price),
        priceSafetag: num('se-p-safetag', PRODUCTS[3].price),
        b1: num('se-b-1', BUNDLES[0].price),
        b2: num('se-b-2', BUNDLES[1].price),
        b3: num('se-b-3', BUNDLES[2].price),
        b5: num('se-b-5', BUNDLES[3].price),
        demoCardId: demoId,
        galTitle: val('se-gal-title'),
        galSub: val('se-gal-sub'),
        galVideo: val('se-gal-video'),
        festivalTheme: (FESTIVALS[val('se-festival')] || val('se-festival') === 'auto') ? val('se-festival') : '',
        festivalUntil: /^\d{4}-\d{2}-\d{2}$/.test(val('se-festival-until')) ? val('se-festival-until') : '',
        starModeDefault: val('se-star-default') === 'empty' ? 'empty' : 'pre5',
        reviewStyleDefault: (val('se-review-style') === 'ai' || val('se-review-style') === 'combo') ? val('se-review-style') : 'classic',
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      for (let i = 1; i <= GAL_N; i++) {
        payload['gal' + i + 'Img'] = __galData[i - 1] || val('se-gal' + i + '-url');
        payload['gal' + i + 'Cap'] = val('se-gal' + i + '-cap');
      }
      if (payload.galVideo && !/^https:\/\//i.test(payload.galVideo)) { showToast('Video link https:// se shuru hona chahiye.'); return; }

      // Firestore document ki limit ~1MB hai; usse pehle saaf message do
      if (JSON.stringify(payload).length > 900000) {
        showToast('Photos ka total size bahut zyada hai. Ek-do photo hata do ya chhoti photo lagao.');
        return;
      }

      db.collection(COLLECTION_NAME).doc('SITE_CONFIG').set(payload, { merge: true })
        .then(() => {
          window.__seDirty = false;
          applySiteConfig(payload);
          cacheSiteCfg(payload);
          showToast('Website Live Update ho gayi!');
        })
        .catch(err => showToast('Error: ' + err.message));
    }

function resetSiteConfig() {
      if (!confirm('Website ko default text & photo par reset karna hai?')) return;
      db.collection(COLLECTION_NAME).doc('SITE_CONFIG').delete()
        .then(() => {
          try { localStorage.removeItem(SITE_CFG_CACHE_KEY); } catch (e) {}
          showToast('Reset ho gaya! Page reload ho raha hai...');
          setTimeout(() => location.reload(), 800);
        })
        .catch(err => showToast('Error: ' + err.message));
    }

(function () {
      const f = document.querySelector('#tab-site-editor form');
      if (f) ['input', 'change'].forEach(ev => f.addEventListener(ev, () => { window.__seDirty = true; }));
    })();

function previewPublicHomeFromAdmin() {
      document.getElementById('view-admin').classList.add('hidden');
      showPublicHome();
    }

try { buildExtraFields('edit'); const _cd = document.getElementById('cfg-domain'); if (_cd) _cd.value = baseDomain; } catch (e) { console.warn(e); }


/* Auto-fill business name from a Google Maps / review link (admin only, best effort, never overwrites) */
(function () {
  function hostOk(u) { try { var x = new URL(u); if (x.protocol !== 'https:') return false; var h = x.hostname.toLowerCase();
    return h === 'maps.app.goo.gl' || h === 'g.page' || h === 'search.google.com' || h === 'maps.google.com' || h === 'share.google' ||
      (h === 'goo.gl' && x.pathname.indexOf('/maps') === 0) || (/^(www\.)?google\.(com|co\.in)$/.test(h) && x.pathname.indexOf('/maps') === 0); } catch (e) { return false; } }
  function localName(u) { try { var m = /\/maps\/place\/([^/@?#]+)/.exec(new URL(u).pathname); if (!m) return '';
    var s = m[1].replace(/\+/g, ' '); try { s = decodeURIComponent(s); } catch (e) {}
    s = s.replace(/\s+/g, ' ').trim(); return (s.length < 2 || /^[-+@\d.,\s]+$/.test(s)) ? '' : s.slice(0, 100); } catch (e) { return ''; } }
  function setup(urlId, nameId, adminOnly) {
    var ue = document.getElementById(urlId), ne = document.getElementById(nameId); if (!ue || !ne) return;
    var hint = document.createElement('p'); hint.className = 'hidden text-[10px] mt-1 font-sans'; ne.parentNode.appendChild(hint);
    function say(t, good) { hint.textContent = t; hint.className = 'text-[10px] mt-1 font-sans ' + (good ? 'text-emerald-400' : 'text-amber-400'); }
    var last = '', lastAt = 0, seq = 0, timer = null;
    function run() {
      var u = (ue.value || '').trim();
      if (!u || (u === last && Date.now() - lastAt < 2000)) return;
      if (adminOnly && !(typeof isAdminSession === 'function' && isAdminSession())) return;
      if (ne.value.trim()) return;                 // box already has a name: never touch it
      if (!hostOk(u)) return;
      last = u; lastAt = Date.now(); var my = ++seq, ln = localName(u);
      if (ln) { ne.value = ln; say('Name filled from the link. You can change it.', true); return; }
      say('Looking up the name...', true);
      CFAPI.adm.linkName(u).then(function (r) {
        if (my !== seq) return;
        if (ne.value.trim()) { hint.className = 'hidden'; return; }   // admin typed meanwhile: keep theirs
        if (r && r.found && r.name) { ne.value = r.name; say('Name filled from the link. You can change it.', true); }
        else say('Name not found, please type it.', false);
      }).catch(function () { if (my === seq && !ne.value.trim()) say('Name not found, please type it.', false); });
    }
    function later() { clearTimeout(timer); timer = setTimeout(run, 600); }
    ue.addEventListener('input', later); ue.addEventListener('change', run); ue.addEventListener('paste', function () { setTimeout(run, 60); });
    ne.addEventListener('input', function () { seq++; if (ne.value.trim()) hint.className = 'hidden'; });
  }
  function init() { setup('edit-input-url', 'edit-input-name', false);  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ===== BILL (image receipt for card buyers) - admin only ===== */
const BILL = { id: '', items: [], file: null, t: 0, busy: false };
function billMoney(n) { return '\u20B9' + (Math.round(Number(n) * 100) / 100).toLocaleString('en-IN'); }
function billDateKey(d) { const p = (n) => String(n).padStart(2, '0'); return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()); }
function billSeqKey(k) { return 'tapspot_bill_seq_' + k; }
function billNextNo(dateKey) { let n = 0; try { n = Number(localStorage.getItem(billSeqKey(dateKey))) || 0; } catch (e) {} return 'TS-' + dateKey + '-' + String(n + 1).padStart(2, '0'); }
function billBumpSeq(no) { const m = /^TS-(\d{8})-(\d+)$/.exec(no || ''); if (!m) return; try { const cur = Number(localStorage.getItem(billSeqKey(m[1]))) || 0; if (Number(m[2]) > cur) localStorage.setItem(billSeqKey(m[1]), String(Number(m[2]))); } catch (e) {} }
function billPref(k, v) { try { if (v === undefined) return localStorage.getItem('tapspot_bill_' + k) || ''; localStorage.setItem('tapspot_bill_' + k, v); } catch (e) {} return ''; }

function billEnsureModal() {
  if (document.getElementById('bill-modal')) return;
  const st = document.createElement('style');
  st.textContent = '#bill-modal{position:fixed;inset:0;z-index:70;background:rgba(2,6,23,.92);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:16px}#bill-modal.on{display:flex}' +
    '#bill-modal .bm-box{background:#0f172a;border:1px solid #334155;border-radius:20px;width:100%;max-width:1040px;padding:18px;color:#e2e8f0;font-family:Inter,Arial,sans-serif}' +
    '#bill-modal .bm-cols{display:flex;gap:18px;flex-wrap:wrap}#bill-modal .bm-f{flex:1 1 340px;min-width:300px}#bill-modal .bm-p{flex:1 1 360px;min-width:300px;text-align:center}' +
    '#bill-modal label{display:block;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin:10px 0 4px}' +
    '#bill-modal input,#bill-modal select{width:100%;background:#020617;border:1px solid #334155;border-radius:10px;padding:10px 12px;color:#fff;font-size:15px}' +
    '#bill-modal .bm-row{display:flex;gap:6px;margin-top:6px}#bill-modal .bm-row input:nth-child(1){flex:3}#bill-modal .bm-row input:nth-child(2){flex:1;min-width:48px}#bill-modal .bm-row input:nth-child(3){flex:1.4}' +
    '#bill-modal .bm-btn{border:0;border-radius:12px;padding:13px;font-weight:800;font-size:15px;cursor:pointer;width:100%;margin-top:10px}' +
    '#bill-modal canvas{max-width:100%;height:auto;border-radius:10px;background:#fff}';
  document.head.appendChild(st);
  const m = document.createElement('div'); m.id = 'bill-modal';
  m.innerHTML = '<div class="bm-box"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px" id="bm-title">Create bill</b><button type="button" id="bm-x" style="background:#1e293b;border:0;color:#fff;border-radius:10px;padding:6px 12px;font-size:16px">&times;</button></div>' +
    '<div class="bm-cols"><div class="bm-f">' +
    '<label>Shop name</label><input id="bm-name" maxlength="80">' +
    '<label>WhatsApp number (to open the chat)</label><input id="bm-phone" inputmode="tel" maxlength="20">' +
    '<label>Items (name, qty, price)</label><div id="bm-items"></div><button type="button" id="bm-add" style="background:none;border:0;color:#fbbf24;font-weight:700;font-size:13px;padding:8px 0">+ Add item</button>' +
    '<div style="display:flex;gap:8px"><div style="flex:1"><label>Discount</label><input id="bm-disc" inputmode="decimal" placeholder="0"></div><div style="flex:1"><label>Payment</label><select id="bm-pay"><option value="paid">Paid in full</option><option value="part">Part payment</option><option value="due">Not paid yet</option></select></div></div>' +
    '<div id="bm-recv-w" style="display:none"><label>Amount received</label><input id="bm-recv" inputmode="decimal"></div>' +
    '<div style="display:flex;gap:8px"><div style="flex:1"><label>Bill no</label><input id="bm-no" maxlength="24"></div><div style="flex:1"><label>Date</label><input id="bm-date" type="date"></div></div>' +
    '<label>Your UPI ID (QR on bill when payment is pending)</label><input id="bm-upi" maxlength="60" placeholder="yourname@bank" autocapitalize="off">' +
    '<label>Your contact number (shown on bill, optional)</label><input id="bm-mine" inputmode="tel" maxlength="20">' +
    '</div><div class="bm-p"><div style="font-size:12px;color:#94a3b8;margin-bottom:6px">Preview</div><canvas id="bm-cv" width="10" height="10"></canvas>' +
    '<button type="button" class="bm-btn" id="bm-send" style="background:#22c55e;color:#04110a">Send bill image on WhatsApp</button>' +
    '<button type="button" class="bm-btn" id="bm-save" style="background:#1e293b;color:#fff;border:1px solid #334155">Save image only</button>' +
    '<div id="bm-err" style="color:#fca5a5;font-size:13px;margin-top:8px;min-height:18px"></div>' +
    '<div style="font-size:11px;color:#64748b;margin-top:4px;line-height:1.5">The share sheet opens: choose WhatsApp, then pick the shop\'s chat. If your phone does not support sharing, the image is saved and the chat is opened so you can attach it.</div></div></div></div>';
  document.body.appendChild(m);
  m.addEventListener('input', billSchedule); m.addEventListener('change', billSchedule);
  m.querySelector('#bm-x').onclick = billClose;
  m.querySelector('#bm-add').onclick = () => { if (BILL.items.length < 8) { billReadItems(); BILL.items.push({ n: '', q: 1, p: '' }); billRenderItems(); billSchedule(); } };
  m.querySelector('#bm-send').onclick = () => billOut(true);
  m.querySelector('#bm-save').onclick = () => billOut(false);
}
function billRenderItems() {
  const w = document.getElementById('bm-items'); w.innerHTML = '';
  BILL.items.forEach((it, i) => {
    const r = document.createElement('div'); r.className = 'bm-row';
    r.innerHTML = '<input placeholder="Item" maxlength="60"><input inputmode="numeric" placeholder="Qty"><input inputmode="decimal" placeholder="Price">' + (BILL.items.length > 1 ? '<button type="button" style="background:#1e293b;border:0;color:#fda4af;border-radius:10px;padding:0 10px">&times;</button>' : '');
    const ins = r.querySelectorAll('input'); ins[0].value = it.n; ins[1].value = it.q; ins[2].value = it.p;
    const x = r.querySelector('button'); if (x) x.onclick = () => { billReadItems(); BILL.items.splice(i, 1); billRenderItems(); billSchedule(); };
    w.appendChild(r);
  });
}
function billReadItems() {
  BILL.items = [...document.querySelectorAll('#bm-items .bm-row')].map(r => { const v = r.querySelectorAll('input'); return { n: v[0].value, q: v[1].value, p: v[2].value }; });
}
function openBillModal(id) {
  const tag = tags.find(t => t.id === id); if (!tag) return;
  billEnsureModal();
  const c = clientsMap[id] || {};
  BILL.id = id; BILL.file = null;
  const shop = c.clientName || ((tag.title && tag.title !== tag.id) ? tag.title : '');
  const g = (k) => document.getElementById(k);
  g('bm-title').textContent = 'Create bill - ' + id;
  g('bm-name').value = shop; g('bm-phone').value = tag.whatsapp || '';
  const amt = Number(c.amount); BILL.items = [{ n: 'TapSpot NFC Review Card', q: 1, p: isFinite(amt) && c.amount !== '' && c.amount != null ? amt : '' }];
  billRenderItems();
  g('bm-disc').value = ''; g('bm-pay').value = c.payStatus === 'pending' ? 'due' : 'paid'; g('bm-recv').value = '';
  const now = new Date(); const iso = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  g('bm-date').value = iso; g('bm-no').value = billNextNo(billDateKey(now));
  g('bm-upi').value = billPref('upi'); g('bm-mine').value = billPref('mine');
  g('bm-err').textContent = '';
  document.getElementById('bill-modal').classList.add('on'); billPaint();
}
function billClose() { const m = document.getElementById('bill-modal'); if (m) m.classList.remove('on'); }
function billSchedule() {
  const g = (k) => document.getElementById(k); g('bm-recv-w').style.display = g('bm-pay').value === 'part' ? 'block' : 'none';
  clearTimeout(BILL.t); BILL.file = null; BILL.t = setTimeout(billPaint, 250);
}
function billRead() {
  const g = (k) => document.getElementById(k).value.trim(); billReadItems();
  const num = (s) => Number(String(s).replace(/,/g, ''));
  const items = []; let err = '';
  BILL.items.forEach(it => {
    const n = String(it.n).trim(); if (!n && String(it.p).trim() === '') return;
    const q = num(it.q === '' ? 1 : it.q), p = num(it.p);
    if (!n) { err = 'Please write the item name.'; return; }
    if (!Number.isInteger(q) || q < 1 || q > 9999) { err = 'Quantity must be a whole number (1 or more).'; return; }
    if (!isFinite(p) || String(it.p).trim() === '' || p < 0 || p > 10000000) { err = 'Please enter a valid price for "' + n + '".'; return; }
    items.push({ n: n.slice(0, 60), q, p });
  });
  if (!err && !items.length) err = 'Add at least one item with a price.';
  const name = g('bm-name'); if (!err && !name) err = 'Please enter the shop name.';
  const sub = items.reduce((a, i) => a + i.q * i.p, 0);
  const disc = g('bm-disc') === '' ? 0 : num(g('bm-disc'));
  if (!err && (!isFinite(disc) || disc < 0 || disc > sub)) err = 'Discount cannot be more than the subtotal.';
  const total = Math.max(0, sub - (isFinite(disc) ? disc : 0));
  const mode = document.getElementById('bm-pay').value; let recv = mode === 'paid' ? total : 0;
  if (mode === 'part') { recv = g('bm-recv') === '' ? NaN : num(g('bm-recv')); if (!err && (!isFinite(recv) || recv < 0 || recv > total)) err = 'Amount received must be between 0 and the total.'; }
  const no = g('bm-no') || 'TS'; const dv = g('bm-date');
  let date = new Date(); if (/^\d{4}-\d{2}-\d{2}$/.test(dv)) date = new Date(dv + 'T12:00:00');
  return { err, d: { name, phone: g('bm-phone'), id: BILL.id, items, sub, disc: isFinite(disc) ? disc : 0, total, recv: isFinite(recv) ? recv : 0, bal: Math.max(0, total - (isFinite(recv) ? recv : 0)), no, date, upi: g('bm-upi'), mine: g('bm-mine') } };
}
function billPaint() {
  const r = billRead(); const cv = document.getElementById('bm-cv'); const eEl = document.getElementById('bm-err');
  eEl.textContent = r.err || '';
  const d = r.err ? Object.assign(r.d, { items: r.d.items.length ? r.d.items : [{ n: 'Item', q: 1, p: 0 }], name: r.d.name || 'Shop name' }) : r.d;
  const c = drawBillCanvas(d); cv.width = c.width; cv.height = c.height; cv.getContext('2d').drawImage(c, 0, 0);
  BILL.file = null; if (!r.err) c.toBlob(b => { if (b) BILL.file = new File([b], d.no.replace(/[^A-Za-z0-9_-]/g, '') + '.png', { type: 'image/png' }); }, 'image/png');
}
function drawBillCanvas(d) {
  const W = 1000, M = 56, F = 'Inter, Arial, sans-serif', rows = d.items.length;
  const hasQr = d.bal > 0 && /^[\w.\-]{2,}@[\w.\-]{2,}$/.test(d.upi || '');
  const H = 1700 + rows * 62;
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const T = (t, px, py, sz, col, al, wt) => { x.font = (wt || 600) + ' ' + sz + 'px ' + F; x.fillStyle = col; x.textAlign = al || 'left'; x.textBaseline = 'alphabetic'; x.fillText(t, px, py); };
  const fit = (t, mw, sz, wt) => { x.font = (wt || 600) + ' ' + sz + 'px ' + F; if (x.measureText(t).width <= mw) return t; while (t.length > 1 && x.measureText(t + '\u2026').width > mw) t = t.slice(0, -1); return t + '\u2026'; };
  const L = (x1, y1, x2, y2, col, w, dash) => { x.beginPath(); x.setLineDash(dash || []); x.moveTo(x1, y1); x.lineTo(x2, y2); x.strokeStyle = col; x.lineWidth = w; x.stroke(); x.setLineDash([]); };
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
  // header
  const g = x.createLinearGradient(M, 50, M + 76, 126); g.addColorStop(0, '#f5c542'); g.addColorStop(1, '#e0841a');
  x.fillStyle = g; x.beginPath(); x.roundRect ? x.roundRect(M, 50, 76, 76, 20) : x.rect(M, 50, 76, 76); x.fill();
  x.fillStyle = '#2a1500'; x.beginPath(); x.moveTo(M + 44, 62); x.lineTo(M + 24, 94); x.lineTo(M + 38, 94); x.lineTo(M + 32, 116); x.lineTo(M + 54, 82); x.lineTo(M + 40, 82); x.closePath(); x.fill();
  T('TapSpot', M + 96, 94, 52, '#111827', 'left', 900); T('NFC Review & Smart Cards', M + 98, 124, 24, '#6b7280', 'left', 600);
  const st = d.bal === 0 ? ['PAID', '#16a34a'] : (d.recv > 0 ? ['PART PAID', '#d97706'] : ['PAYMENT DUE', '#dc2626']);
  x.save(); x.translate(W - M - 120, 92); x.rotate(-0.12); x.font = '900 40px ' + F; const sw = x.measureText(st[0]).width + 40;
  x.strokeStyle = st[1]; x.lineWidth = 6; x.beginPath(); x.roundRect ? x.roundRect(-sw / 2, -34, sw, 68, 12) : x.rect(-sw / 2, -34, sw, 68); x.stroke(); T(st[0], 0, 14, 40, st[1], 'center', 900); x.restore();
  L(M, 156, W - M, 156, '#111827', 4);
  // meta
  T('BILLED TO', M, 206, 20, '#6b7280', 'left', 800); T(fit(d.name, 520, 36, 800), M, 248, 36, '#111827', 'left', 800);
  let my = 282; if (d.phone) { T(d.phone, M, my, 24, '#374151', 'left', 600); my += 32; } T('Card ID: ' + d.id, M, my, 24, '#374151', 'left', 600);
  T('BILL NO', W - M, 206, 20, '#6b7280', 'right', 800); T(d.no, W - M, 244, 30, '#111827', 'right', 800);
  T('DATE', W - M, 284, 20, '#6b7280', 'right', 800); T(d.date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), W - M, 318, 28, '#111827', 'right', 700);
  // table
  let y = 372; x.fillStyle = '#f3f4f6'; x.fillRect(M, y, W - 2 * M, 50);
  T('ITEM', M + 14, y + 33, 20, '#6b7280', 'left', 800); T('QTY', 600, y + 33, 20, '#6b7280', 'right', 800); T('PRICE', 770, y + 33, 20, '#6b7280', 'right', 800); T('AMOUNT', W - M - 14, y + 33, 20, '#6b7280', 'right', 800);
  y += 50; d.items.forEach(it => {
    T(fit(it.n, 440, 28, 600), M + 14, y + 42, 28, '#111827', 'left', 600); T(String(it.q), 600, y + 42, 28, '#111827', 'right', 600);
    T(billMoney(it.p), 770, y + 42, 28, '#111827', 'right', 600); T(billMoney(it.q * it.p), W - M - 14, y + 42, 28, '#111827', 'right', 700);
    y += 62; L(M, y, W - M, y, '#e5e7eb', 2, [6, 6]);
  });
  // totals
  y += 20; const R = W - M - 14;
  const row = (a, b, col, sz, wt) => { sz = sz || 28; T(a, 560, y + 30, sz, col || '#374151', 'left', wt || 600); T(b, R, y + 30, sz, col || '#374151', 'right', wt || 700); y += sz + 18; };
  row('Subtotal', billMoney(d.sub)); if (d.disc > 0) row('Discount', '- ' + billMoney(d.disc), '#16a34a');
  L(560, y + 4, W - M, y + 4, '#111827', 3); y += 14; row('TOTAL', billMoney(d.total), '#111827', 40, 900);
  if (d.recv > 0) row('Received', billMoney(d.recv), '#16a34a', 28, 700);
  row('Balance due', billMoney(d.bal), d.bal > 0 ? '#dc2626' : '#374151', 28, 800);
  y += 10;
  if (hasQr) {
    L(M, y, W - M, y, '#d1d5db', 2, [8, 8]); y += 26;
    const link = 'upi://pay?pa=' + encodeURIComponent(d.upi) + '&pn=TapSpot&am=' + d.bal.toFixed(2) + '&cu=INR&tn=' + encodeURIComponent('Bill ' + d.no);
    const holder = document.createElement('div'); holder.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(holder);
    try { new QRCode(holder, { text: link, width: 420, height: 420, colorDark: '#111111', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M }); } catch (e) {}
    const q = holder.querySelector('canvas'); if (q) x.drawImage(q, M, y, 200, 200); holder.remove();
    T('Pay the balance by UPI', M + 232, y + 56, 30, '#111827', 'left', 800); T('Scan with any UPI app', M + 232, y + 94, 24, '#374151', 'left', 600);
    T('Amount: ' + billMoney(d.bal), M + 232, y + 134, 28, '#dc2626', 'left', 800); T('UPI: ' + fit(d.upi, 400, 24, 600), M + 232, y + 172, 24, '#374151', 'left', 600); y += 224;
  }
  L(M, y + 6, W - M, y + 6, '#111827', 3);
  T('Thank you for your business!', W / 2, y + 56, 30, '#111827', 'center', 800);
  T(d.mine ? ('Questions? WhatsApp ' + d.mine) : 'This is a payment receipt.', W / 2, y + 94, 22, '#6b7280', 'center', 600);
  const out = document.createElement('canvas'); out.width = W; out.height = Math.min(H, y + 120); out.getContext('2d').drawImage(c, 0, 0); return out;
}
function billMarkSent(d) {
  billBumpSeq(d.no); billPref('upi', d.upi); billPref('mine', d.mine);
  try { db.collection(COLLECTION_NAME).doc(d.id).update({ billSent: true }).catch(() => {}); } catch (e) {}
}
async function billOut(share) {
  if (BILL.busy) return; const r = billRead(); const eEl = document.getElementById('bm-err');
  if (r.err) { eEl.textContent = r.err; return; }
  const d = r.d; BILL.busy = true;
  try {
    try { if (document.fonts && document.fonts.load) await document.fonts.load('800 30px Inter'); } catch (e) {}
    let file = BILL.file;
    if (!file) { const c = drawBillCanvas(d); const b = await new Promise(res => c.toBlob(res, 'image/png')); file = new File([b], d.no.replace(/[^A-Za-z0-9_-]/g, '') + '.png', { type: 'image/png' }); }
    if (share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'TapSpot bill ' + d.no }); billMarkSent(d); showToast('Bill ' + d.no + ' shared.'); billClose(); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    billMarkSent(d);
    const n = formatWhatsAppNumber(d.phone);
    if (share && n) { window.open('https://wa.me/' + n, '_blank'); showToast('Bill image saved. Attach it in the WhatsApp chat.'); } else showToast('Bill image saved.');
    billClose();
  } finally { BILL.busy = false; }
}
