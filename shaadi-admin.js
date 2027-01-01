/* TapSpot Shaadi Invitation admin section.
   Loaded after admin.js, only on ?admin=1. Additive: injects one nav
   button + one tab section, wraps switchTab/renderers, touches nothing else.
   Client data is stored as a card doc (id = BRIDE-GROOM) so the existing
   Worker backend serves it publicly at /api/card/<id> for the guest page. */
(function () {
  "use strict";
  if (!new URLSearchParams(location.search).get("admin")) return;

  var state = {
    id: null,            // existing client id being edited (link stays same)
    bridePhoto: "", groomPhoto: "", background: "", gallery: []
  };
  var defaultsLoaded = false;

  function q(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(m) { if (typeof showToast === "function") showToast(m); else alert(m); }
  function isShaadi(t) {
    return t && (t.type === "shaadi" || t.shaadiData ||
      (typeof t.url === "string" && t.url.indexOf("/shaadi/") !== -1));
  }
  function shaadiClients() {
    try { return (typeof tags !== "undefined" ? tags : []).filter(isShaadi); }
    catch (e) { return []; }
  }
  function guestLink(id) { return "https://tapspot.in/shaadi/" + id.toLowerCase(); }
  function guestPageLink(id, envelope) {
    return "https://tapspot.in/shaadi/guests.html?c=" + encodeURIComponent(id) +
      (envelope ? "&design=envelope" : "");
  }
  function slugId(bride, groom) {
    function part(n) {
      return String(n || "").trim().split(/\s+/)[0].toUpperCase()
        .replace(/[^A-Z0-9]/g, "").slice(0, 11);
    }
    var id = (part(bride) + "-" + part(groom)).replace(/^-|-$/g, "");
    return id.length >= 3 ? id.slice(0, 24) : "";
  }

  /* ---------- inject nav button(s) + section ---------- */
  function inject() {
    if (q("tab-shaadi")) return true;
    var siteBtns = document.querySelectorAll("#nav-btn-site-editor");
    var siteTab = q("tab-site-editor");
    if (!siteBtns.length || !siteTab) return false;
    siteBtns.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "nav-btn-shaadi";
      btn.className = "px-3.5 py-1.5 rounded-lg text-xs font-bold text-rose-300 hover:text-white transition";
      btn.textContent = "Shaadi Invitation";
      btn.addEventListener("click", function () { window.switchTab("shaadi"); });
      b.after(btn);
    });
    var sec = document.createElement("div");
    sec.id = "tab-shaadi";
    sec.className = "hidden";
    sec.innerHTML = sectionHtml();
    siteTab.after(sec);
    bind();
    return true;
  }

  function field(label, id, ph, type) {
    return '<div><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">' + label + "</label>" +
      '<input type="' + (type || "text") + '" id="' + id + '" placeholder="' + esc(ph || "") + '" ' +
      'class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-rose-400"></div>';
  }
  function photoBox(label, key, hint) {
    return '<div><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">' + label + "</label>" +
      '<div class="flex items-center gap-3">' +
      '<img id="sh-prev-' + key + '" alt="" class="w-16 h-20 object-cover rounded-xl border border-slate-700 bg-slate-950">' +
      '<div class="flex-1"><input type="file" accept="image/*" id="sh-file-' + key + '" class="text-xs text-slate-300 w-full">' +
      '<p class="text-[10px] text-slate-500 mt-1">' + hint + "</p>" +
      '<button type="button" data-clear="' + key + '" class="text-[10px] font-bold text-rose-300 mt-1">Default photo wapas lagao</button>' +
      "</div></div></div>";
  }
  function sectionHtml() {
    return '<div class="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-5">' +
      '<div><h2 class="text-lg font-black text-white">Shaadi Invitation</h2>' +
      '<p class="text-xs text-slate-400 mt-1">Client ki details bharo, Save karo, uske naam ka link ban jayega. Photo badalne par link wahi rahega. Saari photo automatic chhoti (compress) ho jati hain.</p></div>' +

      '<div class="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">' +
      '<div class="flex items-center justify-between gap-3"><h3 class="text-sm font-black text-white" id="sh-form-title">Naya Client</h3>' +
      '<button type="button" id="sh-new" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-200">+ Naya Client</button></div>' +
      '<div><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Design chuno</label>' +
      '<select id="sh-design" class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-rose-400">' +
      '<option value="palace">Design 1 — Neela Mahal (neela aasmaan, mahal)</option>' +
      '<option value="envelope">Design 2 — Envelope Gulabi Phool (lifafa khulta hai, scratch date)</option>' +
      "</select></div>" +
      '<div class="grid sm:grid-cols-2 gap-4">' +
      field("Dulhan ka naam (pehle)", "sh-bride", "Priya Sharma") +
      field("Dulhe ka naam", "sh-groom", "Rahul Verma") +
      field("Shaadi ki date", "sh-date", "", "date") +
      field("WhatsApp number (optional)", "sh-whatsapp", "98XXXXXXXX") +
      field("Venue", "sh-venue", "Shree Ganesh Marriage Garden") +
      field("Venue address", "sh-address", "Malviya Nagar, Jaipur") +
      "</div>" +
      field("Google Maps link (optional)", "sh-maps", "https://maps.app.goo.gl/...") +
      '<div><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Functions — har line mein ek: Naam | Date Time | Jagah</label>' +
      '<textarea id="sh-functions" rows="5" placeholder="Mehndi | 25 Jan, 11 AM | Sharma Niwas, Jaipur&#10;Sangeet | 25 Jan, 7 PM | Royal Celebration Hall&#10;Pheras | 26 Jan, 7 PM | Shree Ganesh Marriage Garden" ' +
      'class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-rose-400"></textarea></div>' +
      '<details class="bg-slate-950 border border-slate-800 rounded-2xl p-4">' +
      '<summary class="text-xs font-black text-rose-300 cursor-pointer">Design 2 ke liye (optional) — maa-baap ke naam, intro, love story</summary>' +
      '<div class="grid sm:grid-cols-2 gap-4 mt-4">' +
      field("Dulhan ke maa-baap", "sh-bride-parents", "Shri Rajesh Sharma & Shrimati Sunita Sharma") +
      field("Dulhe ke maa-baap", "sh-groom-parents", "Shri Anil Verma & Shrimati Kavita Verma") +
      field("Dulhan intro (ek line)", "sh-bride-intro", "She is the calm to his chaos…") +
      field("Dulha intro (ek line)", "sh-groom-intro", "He is her favourite hello…") +
      field("Hashtag", "sh-hashtag", "#PriyaWedsRahul") +
      "</div>" +
      '<div class="mt-4"><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Love story — har line mein: Heading | Kahani</label>' +
      '<textarea id="sh-story" rows="4" placeholder="Where It All Began | Ek simple hello se sab shuru hua…&#10;Our Forever | Aur ab, aapke aashirwad ke saath…" ' +
      'class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-rose-400"></textarea></div>' +
      '<p class="text-[10px] text-slate-500 mt-2">Khali chhoda to card par sundar sample lines apne aap aa jayengi.</p></details>' +
      '<div class="grid sm:grid-cols-3 gap-4">' +
      photoBox("Dulhan photo", "bridePhoto", "Pehle se lagi hui hai. Asli photo yahan se badlo.") +
      photoBox("Dulha photo", "groomPhoto", "Pehle se lagi hui hai. Asli photo yahan se badlo.") +
      photoBox("Background photo", "background", "Card ke peeche wali photo. Chaho to badlo.") +
      "</div>" +
      '<div><label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Gallery photos — jitni chaho (max 8)</label>' +
      '<input type="file" accept="image/*" multiple id="sh-file-gallery" class="text-xs text-slate-300">' +
      '<div id="sh-gallery" class="flex flex-wrap gap-2 mt-2"></div></div>' +
      '<div class="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-300 break-all">Client link: <span id="sh-link" class="text-emerald-300 font-bold">naam bharte hi banega</span></div>' +
      '<div class="flex flex-wrap gap-2">' +
      '<button type="button" id="sh-save" class="px-5 py-2.5 rounded-xl text-xs font-black bg-rose-500 hover:bg-rose-400 text-white">Save Karo — Link Live</button>' +
      '<button type="button" id="sh-copy" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-200">Link Copy</button>' +
      '<button type="button" id="sh-preview" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-200">Card Dekho</button>' +
      "</div>" +
      '<p id="sh-msg" class="text-[11px] text-slate-400"></p>' +
      "</div>" +

      '<div class="bg-slate-900 border border-slate-800 rounded-3xl p-5">' +
      '<h3 class="text-sm font-black text-white mb-3">Saved Clients</h3>' +
      '<div id="sh-list" class="space-y-2"></div></div>' +
      "</div>";
  }

  /* ---------- defaults preview (AI couple + background already in card) ---------- */
  function loadDefaults() {
    if (defaultsLoaded) { paintPreviews(); return; }
    defaultsLoaded = true;
    ["shaadi/assets.js", "shaadi/assets-late.js"].forEach(function (src) {
      var sc = document.createElement("script");
      sc.src = src; sc.onload = paintPreviews;
      document.head.appendChild(sc);
    });
  }
  function paintPreviews() {
    var A = window.SHAADI_ASSETS || {};
    var map = { bridePhoto: A.bride, groomPhoto: A.groom, background: A.sky };
    Object.keys(map).forEach(function (k) {
      var img = q("sh-prev-" + k);
      if (img) img.src = state[k] || map[k] || "";
    });
    var g = q("sh-gallery");
    if (g) {
      g.innerHTML = state.gallery.map(function (src, i) {
        return '<span class="relative inline-block"><img src="' + esc(src) + '" class="w-16 h-20 object-cover rounded-xl border border-slate-700">' +
          '<button type="button" data-del-gallery="' + i + '" class="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black rounded-full w-5 h-5">×</button></span>';
      }).join("");
      g.querySelectorAll("[data-del-gallery]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.gallery.splice(+b.getAttribute("data-del-gallery"), 1); paintPreviews();
        });
      });
    }
  }

  /* ---------- auto-compress uploads ---------- */
  function compress(file, maxSide, limit) {
    if (typeof fileToDataUrl === "function") return fileToDataUrl(file, maxSide, "image/jpeg", limit);
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onerror = reject;
      r.onload = function () {
        var img = new Image();
        img.onerror = reject;
        img.onload = function () {
          var side = maxSide;
          for (var a = 0; a < 8; a++) {
            var sc = Math.min(1, side / Math.max(img.width, img.height));
            var c = document.createElement("canvas");
            c.width = Math.max(1, Math.round(img.width * sc));
            c.height = Math.max(1, Math.round(img.height * sc));
            var x = c.getContext("2d");
            x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
            x.drawImage(img, 0, 0, c.width, c.height);
            var qs = [0.8, 0.7, 0.6, 0.5];
            for (var i = 0; i < qs.length; i++) {
              var out = c.toDataURL("image/jpeg", qs[i]);
              if (out.length <= limit) return resolve(out);
            }
            side = Math.round(side * 0.8);
            if (side < 240) break;
          }
          reject(new Error("Photo bahut badi hai, dusri photo try karo."));
        };
        img.src = r.result;
      };
      r.readAsDataURL(file);
    });
  }
  function bindPhoto(key, maxSide, limit) {
    q("sh-file-" + key).addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      compress(f, maxSide, limit).then(function (url) {
        state[key] = url; paintPreviews();
        toast("Photo ready! Automatic chhoti ho gayi. Ab Save dabao.");
      }).catch(function (err) { toast(err.message || "Photo upload nahi hui."); });
      e.target.value = "";
    });
  }

  function currentId() {
    if (state.id) return state.id;
    var base = slugId(q("sh-bride").value, q("sh-groom").value);
    if (!base) return "";
    var taken = {};
    try { (typeof tags !== "undefined" ? tags : []).forEach(function (t) { taken[t.id] = t; }); } catch (e) {}
    if (!taken[base] || isShaadi(taken[base])) return base;
    for (var i = 2; i < 50; i++) {
      var cand = (base.slice(0, 21) + "-" + i);
      if (!taken[cand]) return cand;
    }
    return base;
  }
  function paintLink() {
    var id = currentId();
    q("sh-link").textContent = id ? guestLink(id) : "naam bharte hi banega";
  }

  function resetForm() {
    state = { id: null, bridePhoto: "", groomPhoto: "", background: "", gallery: [] };
    ["sh-bride", "sh-groom", "sh-date", "sh-whatsapp", "sh-venue", "sh-address", "sh-maps", "sh-functions",
     "sh-bride-parents", "sh-groom-parents", "sh-bride-intro", "sh-groom-intro", "sh-hashtag", "sh-story"]
      .forEach(function (id) { if (q(id)) q(id).value = ""; });
    if (q("sh-design")) q("sh-design").value = "palace";
    q("sh-form-title").textContent = "Naya Client";
    q("sh-msg").textContent = "";
    paintPreviews(); paintLink();
  }

  function editClient(t) {
    var d = null;
    if (t.shaadiData) {
      try { d = typeof t.shaadiData === "string" ? JSON.parse(t.shaadiData) : t.shaadiData; } catch (e) {}
    }
    if (!d) d = {
      bride: t.title || "", groom: t.category || "", date: /^\d{4}-\d{2}-\d{2}/.test(t.tagline || "") ? t.tagline : "",
      venue: t.offer || "", functions: [t.bannerText, t.repeatOffer].filter(Boolean),
      bridePhoto: t.logo || "", background: t.cover || "", maps: t.maps || "", whatsapp: t.whatsapp || ""
    };
    state = {
      id: t.id, bridePhoto: d.bridePhoto || "", groomPhoto: d.groomPhoto || "",
      background: d.background || "", gallery: Array.isArray(d.gallery) ? d.gallery.slice() : []
    };
    q("sh-bride").value = d.bride || ""; q("sh-groom").value = d.groom || "";
    q("sh-date").value = /^\d{4}-\d{2}-\d{2}/.test(d.date || "") ? d.date.slice(0, 10) : "";
    q("sh-whatsapp").value = d.whatsapp || ""; q("sh-venue").value = d.venue || "";
    q("sh-address").value = d.venueAddress || ""; q("sh-maps").value = d.maps || "";
    q("sh-functions").value = (d.functions || []).join("\n");
    if (q("sh-design")) q("sh-design").value = d.design === "envelope" ? "envelope" : "palace";
    q("sh-bride-parents").value = d.brideParents || "";
    q("sh-groom-parents").value = d.groomParents || "";
    q("sh-bride-intro").value = d.brideIntro || "";
    q("sh-groom-intro").value = d.groomIntro || "";
    q("sh-hashtag").value = d.hashtag || "";
    q("sh-story").value = d.story || "";
    q("sh-form-title").textContent = "Client Edit Karo — " + t.id;
    paintPreviews(); paintLink();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderList() {
    var box = q("sh-list");
    if (!box) return;
    var list = shaadiClients();
    if (!list.length) {
      box.innerHTML = '<p class="text-xs text-slate-500">Abhi koi shaadi client nahi hai. Upar form bhar ke pehla client banao.</p>';
      return;
    }
    box.innerHTML = "";
    list.forEach(function (t) {
      var row = document.createElement("div");
      row.className = "flex flex-wrap items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5";
      var _d2 = false;
      try {
        var _sd = typeof t.shaadiData === "string" ? JSON.parse(t.shaadiData) : t.shaadiData;
        _d2 = !!(_sd && _sd.design === "envelope");
      } catch (e) {}
      row.innerHTML = '<div class="flex-1 min-w-[160px]"><div class="text-sm font-bold text-white">' +
        esc(t.title || t.id) + (t.category ? " weds " + esc(t.category) : "") +
        ' <span class="text-[10px] font-black text-rose-300">' + (_d2 ? "DESIGN 2 · ENVELOPE" : "DESIGN 1 · MAHAL") + "</span></div>" +
        '<div class="text-[11px] text-emerald-300 break-all">' + esc(guestLink(t.id)) + "</div></div>";
      [["Edit", function () { editClient(t); }],
       ["Link Copy", function () { copyText(guestLink(t.id)); }],
       ["Card Dekho", function () { window.open(guestLink(t.id), "_blank"); }],
       ["Guest Links Copy", function () { copyText(guestPageLink(t.id, _d2)); }],
       ["Guest Page", function () { window.open(guestPageLink(t.id, _d2), "_blank"); }],
       ["Delete", function () { deleteClient(t); }]].forEach(function (pair) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = pair[0];
        b.className = "px-3 py-1.5 rounded-lg text-[11px] font-bold " +
          (pair[0] === "Delete" ? "bg-rose-900/50 text-rose-300" : "bg-slate-800 text-slate-200");
        b.addEventListener("click", pair[1]);
        row.appendChild(b);
      });
      box.appendChild(row);
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast("Link copy ho gaya!"); },
        function () { prompt("Link copy karo:", text); });
    } else prompt("Link copy karo:", text);
  }

  function deleteClient(t) {
    if (!confirm((t.title || t.id) + " ka shaadi card delete karna hai? Link band ho jayega.")) return;
    var b = db.batch();
    b.delete(db.collection(COLLECTION_NAME).doc(t.id));
    b.delete(db.collection("nfcSecrets").doc(t.id));
    b.commit().then(function () {
      toast("Client delete ho gaya.");
      if (state.id === t.id) resetForm();
      setTimeout(renderList, 800);
    }).catch(function (e) { toast("Delete nahi hua: " + (e.message || e)); });
  }

  function save() {
    var bride = q("sh-bride").value.trim(), groom = q("sh-groom").value.trim();
    if (!bride || !groom) { toast("Dulhan aur dulhe ka naam bharo."); return; }
    var id = currentId();
    if (!id) { toast("Naam English letters mein likho taaki link ban sake."); return; }
    var data = {
      bride: bride, groom: groom, date: q("sh-date").value,
      venue: q("sh-venue").value.trim(), venueAddress: q("sh-address").value.trim(),
      functions: q("sh-functions").value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean),
      maps: q("sh-maps").value.trim(), whatsapp: q("sh-whatsapp").value.replace(/\D/g, ""),
      design: q("sh-design") && q("sh-design").value === "envelope" ? "envelope" : "palace",
      brideParents: q("sh-bride-parents").value.trim(),
      groomParents: q("sh-groom-parents").value.trim(),
      brideIntro: q("sh-bride-intro").value.trim(),
      groomIntro: q("sh-groom-intro").value.trim(),
      hashtag: q("sh-hashtag").value.trim(),
      story: q("sh-story").value.trim(),
      bridePhoto: state.bridePhoto, groomPhoto: state.groomPhoto,
      background: state.background, gallery: state.gallery.slice(0, 8)
    };
    var isNew = !state.id;
    var link = guestLink(id);
    var full = {
      title: bride, category: groom, tagline: data.date, offer: data.venue,
      bannerText: data.functions.join(" | ").slice(0, 500),
      url: link, maps: data.maps, whatsapp: data.whatsapp,
      logo: data.bridePhoto, cover: data.background,
      type: "shaadi", aiEnabled: false, shaadiData: JSON.stringify(data)
    };
    if (isNew) {
      full.taps = 0; full.insta = "";
      full.createdAt = firebase.firestore.FieldValue.serverTimestamp();
    }
    if (JSON.stringify(full).length > 850000) {
      toast("Photos ka total size zyada hai. Ek-do gallery photo hata do.");
      return;
    }
    var btn = q("sh-save");
    btn.disabled = true; btn.textContent = "Save ho raha hai…";
    q("sh-msg").textContent = "";

    function attempt(payload, isFallback) {
      var b = db.batch();
      if (isNew) {
        var buf = new Uint32Array(1); crypto.getRandomValues(buf);
        b.set(db.collection("nfcSecrets").doc(id),
          { pin: String(100000 + (buf[0] % 900000)) }, { merge: true });
      }
      b.set(db.collection(COLLECTION_NAME).doc(id), payload, { merge: true });
      return b.commit().then(function () { return isFallback; });
    }
    attempt(full, false).catch(function (err) {
      /* Worker ne naya field/type mana kiya to purane fields se save karo */
      var mapped = {
        title: bride, category: groom, tagline: data.date.slice(0, 60),
        offer: data.venue.slice(0, 80),
        bannerText: data.functions.join(" | ").slice(0, 80),
        repeatOffer: data.functions.slice(2).join(" | ").slice(0, 80),
        url: link, maps: data.maps, whatsapp: data.whatsapp,
        logo: data.bridePhoto, cover: data.background,
        type: "review", aiEnabled: false
      };
      if (isNew) {
        mapped.taps = 0; mapped.insta = "";
        mapped.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      }
      return attempt(mapped, true);
    }).then(function (usedFallback) {
      state.id = id;
      q("sh-form-title").textContent = "Client Edit Karo — " + id;
      paintLink();
      toast("Save ho gaya! Client link live hai.");
      q("sh-msg").textContent = usedFallback
        ? "Note: server ne extra details wala format mana kiya, isliye basic details save hui hain (naam/date/venue/dulhan photo/background). Gallery, dulha photo aur Design 2 choice is mode mein save nahi hoti — card Design 1 mein khulega."
        : "Link client ko bhej do: " + link;
      setTimeout(renderList, 1200);
    }).catch(function (err) {
      toast("Save nahi hua: " + (err.message || err));
      q("sh-msg").textContent = "Save fail hua. Internet check karke dobara try karo. (" + (err.apiCode || err.message || err) + ")";
    }).finally(function () {
      btn.disabled = false; btn.textContent = "Save Karo — Link Live";
    });
  }

  function bind() {
    bindPhoto("bridePhoto", 800, 150000);
    bindPhoto("groomPhoto", 800, 150000);
    bindPhoto("background", 1200, 200000);
    document.querySelectorAll("[data-clear]").forEach(function (b) {
      b.addEventListener("click", function () {
        state[b.getAttribute("data-clear")] = ""; paintPreviews();
      });
    });
    q("sh-file-gallery").addEventListener("change", function (e) {
      var files = Array.prototype.slice.call(e.target.files || []);
      e.target.value = "";
      var room = 8 - state.gallery.length;
      if (room <= 0) { toast("Gallery mein max 8 photo lagti hain."); return; }
      files.slice(0, room).forEach(function (f) {
        compress(f, 900, 130000).then(function (url) {
          state.gallery.push(url); paintPreviews();
        }).catch(function (err) { toast(err.message || "Photo upload nahi hui."); });
      });
      if (files.length > room) toast("Sirf pehli " + room + " photo lagi (max 8).");
    });
    ["sh-bride", "sh-groom"].forEach(function (id) {
      q(id).addEventListener("input", paintLink);
    });
    q("sh-new").addEventListener("click", resetForm);
    q("sh-save").addEventListener("click", save);
    q("sh-copy").addEventListener("click", function () {
      var id = currentId();
      if (id) copyText(guestLink(id)); else toast("Pehle naam bharo.");
    });
    q("sh-preview").addEventListener("click", function () {
      var id = currentId();
      var env = q("sh-design") && q("sh-design").value === "envelope";
      if (id) window.open(guestLink(id) + (env ? "?design=envelope" : ""), "_blank");
      else if (env) window.open("https://tapspot.in/shaadi/?design=envelope", "_blank");
      else toast("Pehle naam bharo.");
    });
    paintLink();
  }

  /* ---------- tab switching + keep shaadi docs out of card lists ---------- */
  function wrap() {
    if (window.__shaadiWrapped) return;
    window.__shaadiWrapped = true;
    var origSwitch = window.switchTab;
    if (typeof origSwitch === "function") {
      window.switchTab = function (tab) {
        if (tab === "shaadi") {
          ["tags", "hub-tags", "one-tags", "menu-tags", "saf-tags", "batch",
           "qr-studio", "resellers", "partner", "site-editor"].forEach(function (t) {
            var el = q("tab-" + t); if (el) el.classList.add("hidden");
            var nb = q("nav-btn-" + t);
            if (nb) nb.className = "px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition";
          });
          q("tab-shaadi").classList.remove("hidden");
          document.querySelectorAll("#nav-btn-shaadi").forEach(function (nb) {
            nb.className = "px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-rose-600 transition";
          });
          try { currentListTab = "shaadi"; } catch (e) {}
          var tb = q("list-toolbar"); if (tb) tb.classList.add("hidden");
          loadDefaults(); renderList();
          return;
        }
        var sec = q("tab-shaadi"); if (sec) sec.classList.add("hidden");
        document.querySelectorAll("#nav-btn-shaadi").forEach(function (nb) {
          nb.className = "px-3.5 py-1.5 rounded-lg text-xs font-bold text-rose-300 hover:text-white transition";
        });
        origSwitch(tab);
      };
    }
    ["renderTagsTable", "renderStandees", "renderQrStudio"].forEach(function (name) {
      var orig = window[name];
      if (typeof orig !== "function") return;
      window[name] = function () {
        var all;
        try { all = tags; tags = all.filter(function (t) { return !isShaadi(t); }); } catch (e) { return orig(); }
        try { return orig(); } finally { try { tags = all; } catch (e) {} }
      };
    });
  }

  /* Admin DOM login ke baad bhi badal sakta hai, isliye section gayab ho to
     dobara inject karo. Pehle sirf 20 second try hota tha — authenticator
     login mein der lagne par button kabhi aata hi nahi tha. */
  function ensure() { if (inject()) wrap(); }
  ensure();
  var tries = 0;
  var timer = setInterval(function () {
    ensure();
    if (q("tab-shaadi") && ++tries > 5) { /* stable hai, phir bhi observer rakho */ }
    if (++tries > 1800) clearInterval(timer); /* ~30 minute tak nazar rakho */
  }, 1000);
  if (window.MutationObserver && document.body) {
    var pending = false;
    new MutationObserver(function () {
      if (pending || q("tab-shaadi")) return;
      pending = true;
      setTimeout(function () { pending = false; ensure(); }, 300);
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
