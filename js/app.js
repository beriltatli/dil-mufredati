// Arayüz mantığı: içerik render'ı, ilerleme takibi ve sekme geçişleri.
// Veriler data.js dosyasından gelir (bu dosyadan önce yüklenir).

function renderFoundation(){
  let html = `<div class="fnd-panel">`;
  let total = 0;
  FOUNDATION_EN.forEach(c=> total += c[1].length);
  html += `<div class="note" style="margin-top:0"><b>Toplam:</b> ${FOUNDATION_EN.length} kategori + düzensiz fiiller, ~${total + IRREGULAR_VERBS.length} kelime. Bildiklerini atla, bilmediklerini işaretleyip Anki'ye ekle — bu bir öğretim değil, bir <b>tarama</b>.</div>`;
  FOUNDATION_EN.forEach(([cat, words])=>{
    html += `<div class="cat-head">${cat}<span class="countpill">${words.length} kelime</span></div>`;
    html += `<div class="simple-card"><table class="vocab"><tr><th>Kelime</th><th>Anlam</th></tr>
      ${words.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td></tr>`).join("")}
      </table></div>`;
  });
  html += `<div class="cat-head">Düzensiz Fiiller (Irregular Verbs)<span class="countpill">${IRREGULAR_VERBS.length} fiil</span></div>`;
  html += `<div class="simple-card"><table class="vocab"><tr><th>V1 (Base)</th><th>V2 (Past Simple)</th><th>V3 (Past Participle)</th><th>Anlam</th></tr>
    ${IRREGULAR_VERBS.map(v=>`<tr><td>${v[0]}</td><td>${v[1]}</td><td>${v[2]}</td><td>${v[3]}</td></tr>`).join("")}
    </table></div>`;
  html += `</div>`;
  document.getElementById("fndPane").innerHTML = html;
}

function renderAcademic(){
  const A = ACADEMIC_EN;
  let html = `<div class="note" style="margin-top:0"><b>Ne zaman kullanılır:</b> IELTS Academic Writing/Speaking, yurtdışı yüksek lisans başvuru yazıları, ders/rapor sunumları ve makale yazımı. Günlük konuşmada bu kelimeleri kullanmazsın — bunlar <b>yazılı/resmi</b> İngilizce için.</div>`;
  html += `<div class="cat-head ac">Akademik Fiiller<span class="countpill">${A.verbs.length} kelime</span></div>
    <div class="simple-card"><table class="vocab"><tr><th>Kelime</th><th>Anlam</th></tr>${A.verbs.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td></tr>`).join("")}</table></div>`;
  html += `<div class="cat-head ac">Akademik İsimler<span class="countpill">${A.nouns.length} kelime</span></div>
    <div class="simple-card"><table class="vocab"><tr><th>Kelime</th><th>Anlam</th></tr>${A.nouns.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td></tr>`).join("")}</table></div>`;
  html += `<div class="cat-head ac">Akademik Sıfatlar<span class="countpill">${A.adjectives.length} kelime</span></div>
    <div class="simple-card"><table class="vocab"><tr><th>Kelime</th><th>Anlam</th></tr>${A.adjectives.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td></tr>`).join("")}</table></div>`;
  html += `<div class="cat-head ac">Akademik Bağlaçlar & Geçiş İfadeleri<span class="countpill">${A.linkers.length} kelime</span></div>
    <div class="simple-card"><table class="vocab"><tr><th>Kelime</th><th>Anlam</th></tr>${A.linkers.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td></tr>`).join("")}</table></div>`;
  html += `<div class="cat-head ac">Akademik Kolokasyonlar<span class="countpill">${A.collocations.length} kalıp</span></div>
    <div class="simple-card"><table class="vocab"><tr><th>Kalıp</th><th>Anlam</th></tr>${A.collocations.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td></tr>`).join("")}</table></div>`;
  html += `<div class="cat-head ac">Hedge Dili (Temkinli İfadeler)<span class="countpill">${A.hedging.length} kalıp</span></div>`;
  html += `<div class="note" style="margin-top:0">Akademik yazıda kesin iddialardan kaçınmak, bulguları temkinli sunmak beklenir — "is" yerine "appears to be", "proves" yerine "suggests" gibi.</div>`;
  html += A.hedging.map(p=>`<div class="phrase-card"><div class="en">${p[0]}</div><div class="tr">${p[1]}</div></div>`).join("");
  html += `<div class="cat-head ac">Makale / Deneme Yapısı — Bölüm Bölüm Kalıp Cümleler<span class="countpill">${Object.values(A.essayStructure).flat().length} kalıp</span></div>`;
  Object.entries(A.essayStructure).forEach(([section, phrases])=>{
    html += `<div class="subhead">${section}</div>`;
    html += phrases.map(p=>`<div class="phrase-card"><div class="en">${p[0]}</div><div class="tr">${p[1]}</div></div>`).join("");
  });
  document.getElementById("acPane").innerHTML = html;
}

function renderEngineering(){
  let html = "";
  let total = 0;
  ENGINEERING_EN.forEach(c=> total += c[1].length);
  html += `<div class="note" style="margin-top:0"><b>Toplam:</b> ${ENGINEERING_EN.length} alan, ~${total} kelime. Proje raporların, staj başvuruların, iş görüşmelerin ve akademik yazıların için doğrudan kullanılabilir.</div>`;
  ENGINEERING_EN.forEach(([cat, words])=>{
    html += `<div class="cat-head eng">${cat}<span class="countpill">${words.length} kelime</span></div>`;
    html += `<div class="simple-card"><table class="vocab"><tr><th>Kelime</th><th>Anlam</th></tr>
      ${words.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td></tr>`).join("")}
      </table></div>`;
  });
  document.getElementById("engPane").innerHTML = html;
}

function goToSource(lang, day){
  showTab(lang);
  setTimeout(()=>{
    const el = document.getElementById(`${lang}-day-${day}`);
    if(el){
      el.scrollIntoView({behavior:"smooth", block:"start"});
      el.style.outline = "2px solid var(--accent)";
      el.style.outlineOffset = "3px";
      setTimeout(()=>{ el.style.outline=""; el.style.outlineOffset=""; }, 1600);
    }
  }, 60);
}

const SRC_LABELS = { tn:"Zamanlar", gm:"Dil Bilgisi", de:"Almanca" };
function renderPlan(plan){
  let html = `<div class="note" style="margin-top:0"><b>${plan.icon} ${plan.title}:</b> ${plan.desc} Bu plan içerik tekrar etmez — her madde ilgili sekmedeki güne işaret eder; "Kaynağa git" ile o güne direkt atlayabilirsin. "Tekrar & Pratik" günlerinde o ana kadarki konuları serbestçe gözden geçir.${plan.extraNote ? " "+plan.extraNote : ""}</div>`;
  plan.days.forEach(([day, title, srcLang, srcDay, noteOverride])=>{
    const srcLabel = SRC_LABELS[srcLang] || null;
    html += `<div class="day plan-day" id="${plan.id}-day-${day}">
      <div class="dhead">
        <div class="chk" onclick="toggle('${plan.id}',${day})" id="chk-${plan.id}-${day}">✓</div>
        <div style="flex:1">
          <div class="dtitle"><span class="lvl">Gün ${day}</span>${title}</div>
          ${srcLabel ? `<div class="dsub">Kaynak: ${srcLabel} · <span class="gotolink" onclick="goToSource('${srcLang}',${srcDay})">Kaynağa git →</span></div>` : `<div class="dsub">${noteOverride || "Bağımsız tekrar / pratik günü"}</div>`}
        </div>
      </div>
    </div>`;
  });
  document.getElementById(`${plan.id}Pane`).innerHTML = html;
}

function renderAllPlans(){ PLANS.forEach(p=>renderPlan(p)); DE_PLANS.forEach(p=>renderPlan(p)); }

function typeTag(t){ return t ? `<span class="type ${t}">${t}</span>` : ""; }
function artTag(a){
  if(a==="der"||a==="die"||a==="das") return `<span class="art ${a}">${a}</span>`;
  if(a==="der/die") return `<span class="art der">der</span> / <span class="art die">die</span>`;
  return a || "";
}

const dayLevel = { tn:{}, gm:{} };
const levelTotals = { tn:{}, gm:{} };
const levelDone = { tn:{}, gm:{} };

function renderLevelDays(days, containerId, langKey, subLabel){
  let html = "", curLevel = "";
  days.forEach((d)=>{
    const [level, day, topic, rules, examples, vocab, extra] = d;
    dayLevel[langKey][day] = level;
    levelTotals[langKey][level] = (levelTotals[langKey][level]||0) + 1;
    if(level !== curLevel){
      curLevel = level;
      html += `<div class="week-head">SEVİYE ${level}
        <span class="lvlprogwrap"><span class="lvlbar-track"><span class="lvlbar-fill" id="lvlbar-${langKey}-${level}"></span></span>
        <span class="lvlpct" id="lvlpct-${langKey}-${level}">0/0</span></span>
      </div>`;
    }
    html += `<div class="day" id="${langKey}-day-${day}">
      <div class="dhead">
        <div class="chk" onclick="toggle('${langKey}',${day})" id="chk-${langKey}-${day}">✓</div>
        <div><div class="dtitle"><span class="lvl">${level}</span>${topic}</div><div class="dsub">${subLabel}</div></div>
      </div>
      <div class="rulebox"><ul style="margin:0;padding-left:18px">${rules.map(r=>`<li>${r}</li>`).join("")}</ul></div>
      <div class="examples">${examples.map(e=>`<div class="ex"><div class="s">${e[0]}</div><div class="t">${e[1]}</div></div>`).join("")}</div>
      <div class="vocab-title">${langKey==='gm' ? 'Yapı / Kelime' : 'Kelime'}</div>
      <table class="vocab"><tr><th>Kelime / Yapı</th><th>Anlam</th>${vocab[0].length>2 ? '<th>Tür</th>' : ''}</tr>
      ${vocab.map(v=>`<tr><td>${v[0]}</td><td>${v[1]}</td>${v[2] ? `<td>${typeTag(v[2])}</td>` : (vocab[0].length>2?'<td></td>':'')}</tr>`).join("")}
      </table>
      ${extra ? `<div class="vocab-title">Deyim / Phrasal Verb / Kalıp</div><table class="vocab"><tr><th>Kalıp</th><th>Anlam</th><th>Tür</th></tr>${extra.map(v=>`<tr><td>${v[0]}</td><td>${v[1]}</td><td>${typeTag(v[2])}</td></tr>`).join("")}</table>` : ""}
    </div>`;
  });
  document.getElementById(containerId).innerHTML = html;
  Object.keys(levelTotals[langKey]).forEach(lv=>{
    const el = document.getElementById(`lvlpct-${langKey}-${lv}`);
    if(el) el.textContent = `0/${levelTotals[langKey][lv]}`;
  });
}

function renderTenses(){ renderLevelDays(TENSES_DAYS, "tnPane", "tn", "Zamanlar"); }
function renderGrammar(){ renderLevelDays(GRAMMAR_DAYS, "gmPane", "gm", "Dil Bilgisi"); }

function renderDe(){
  let html = "", curWeek = 0;
  DE_DAYS.forEach((d)=>{
    const [week, day, topic, rules, examples, nouns, extra] = d;
    if(week !== curWeek){ curWeek = week; html += `<div class="week-head">${week}. Hafta</div>`; }
    html += `<div class="day de-block" id="de-day-${day}">
      <div class="dhead">
        <div class="chk" onclick="toggle('de',${day})" id="chk-de-${day}">✓</div>
        <div><div class="dtitle">Gün ${day} — ${topic}</div><div class="dsub">Almanca · Hafta ${week}</div></div>
      </div>
      <div class="rulebox"><ul style="margin:0;padding-left:18px">${rules.map(r=>`<li>${r}</li>`).join("")}</ul></div>
      <div class="examples">${examples.map(e=>`<div class="ex"><div class="s">${e[0]}</div><div class="t">${e[1]}</div></div>`).join("")}</div>
      <table class="vocab"><tr><th>Kelime</th><th>Artikel</th><th>Çoğul</th><th>Anlam</th></tr>
      ${nouns.map(n=>`<tr><td>${n[0]}</td><td>${artTag(n[1])}</td><td>${n[2]}</td><td>${n[3]}</td></tr>`).join("")}
      </table>
      ${extra ? `<table class="vocab" style="margin-top:6px"><tr><th>Ek kelime</th><th>Anlam</th><th>Tür</th></tr>${extra.map(v=>`<tr><td>${v[0]}</td><td>${v[1]}</td><td>${typeTag(v[2])}</td></tr>`).join("")}</table>` : ""}
    </div>`;
  });
  document.getElementById("dePane").innerHTML = html;
}

const state = { tn:new Set(), gm:new Set(), de:new Set(), p1:new Set(), p2:new Set(), p3:new Set(), p4:new Set(), p5:new Set(),
  dp1:new Set(), dp2:new Set(), dp3:new Set(), dp4:new Set(), dp5:new Set() };
const totals = { tn: TENSES_DAYS.length, gm: GRAMMAR_DAYS.length, de: DE_DAYS.length, p1:15, p2:15, p3:15, p4:15, p5:15,
  dp1:15, dp2:15, dp3:15, dp4:15, dp5:15 };
const idSuffix = { tn:"Tn", gm:"Gm", de:"De", p1:"P1", p2:"P2", p3:"P3", p4:"P4", p5:"P5",
  dp1:"Dp1", dp2:"Dp2", dp3:"Dp3", dp4:"Dp4", dp5:"Dp5" };

const STORAGE_KEY = "dilMufredatiProgress";
function saveState(){
  const out = {};
  Object.keys(state).forEach(lang=> out[lang] = [...state[lang]]);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(out));
}
function loadState(){
  try{
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    Object.keys(state).forEach(lang=>{
      if(Array.isArray(raw[lang])) state[lang] = new Set(raw[lang]);
    });
  }catch(e){ /* bozuk veri varsa boş state ile devam et */ }
}
function applyRestoredState(){
  Object.keys(state).forEach(lang=>{
    state[lang].forEach(day=>{
      const chk = document.getElementById(`chk-${lang}-${day}`);
      const row = document.getElementById(`${lang}-day-${day}`);
      if(chk) chk.classList.add("on");
      if(row) row.classList.add("done");
    });
  });
}
function resetProgress(){
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

function toggle(lang, day){
  const set = state[lang];
  const nowOn = !set.has(day);
  if(set.has(day)) set.delete(day); else set.add(day);
  document.getElementById(`chk-${lang}-${day}`).classList.toggle("on");
  document.getElementById(`${lang}-day-${day}`).classList.toggle("done");
  updateProgress(lang);
  if(dayLevel[lang] && dayLevel[lang][day]!==undefined) updateLevelProgress(lang, dayLevel[lang][day]);
  saveState();
}
function updateLevelProgress(lang, level){
  const total = levelTotals[lang][level] || 0;
  let done = 0;
  Object.keys(dayLevel[lang]).forEach(dy=>{
    if(dayLevel[lang][dy]===level && state[lang].has(Number(dy))) done++;
  });
  const pct = total ? Math.round(done/total*100) : 0;
  const bar = document.getElementById(`lvlbar-${lang}-${level}`);
  const pctEl = document.getElementById(`lvlpct-${lang}-${level}`);
  if(bar) bar.style.width = pct+"%";
  if(pctEl) pctEl.textContent = `${done}/${total}`;
}
function updateProgress(lang){
  const total = totals[lang];
  const done = state[lang].size;
  const pct = Math.round(done/total*100);
  document.getElementById(`bar${idSuffix[lang]}`).style.width = pct+"%";
  document.getElementById(`pct${idSuffix[lang]}`).textContent = `${done}/${total}`;
}

const ALL_TABS = ["fnd","tn","gm","ac","eng","de","p1","p2","p3","p4","p5","dp1","dp2","dp3","dp4","dp5"];
const PROGRESS_TABS = ["tn","gm","de","p1","p2","p3","p4","p5","dp1","dp2","dp3","dp4","dp5"];
function showTab(tab){
  document.querySelectorAll(".tabbtn").forEach(b=>b.classList.remove("active"));
  document.querySelector(`.tabbtn.${tab}`).classList.add("active");
  ALL_TABS.forEach(t=>{
    document.getElementById(`${t}Pane`).classList.toggle("hidden", t!==tab);
  });
  const note = document.getElementById(`note${tab.charAt(0).toUpperCase()+tab.slice(1)}`);
  document.querySelectorAll(".note").forEach(n=>n.classList.add("hidden"));
  if(note) note.classList.remove("hidden");
  PROGRESS_TABS.forEach(t=>{
    const el = document.getElementById(`prog${t.charAt(0).toUpperCase()+t.slice(1)}`);
    if(el) el.classList.toggle("hidden", tab!==t);
  });
}

loadState();
renderFoundation(); renderTenses(); renderGrammar(); renderAcademic(); renderEngineering(); renderDe(); renderAllPlans();
applyRestoredState();
["tn","gm","de","p1","p2","p3","p4","p5","dp1","dp2","dp3","dp4","dp5"].forEach(updateProgress);
["tn","gm"].forEach(lang=> Object.keys(levelTotals[lang]).forEach(lv=> updateLevelProgress(lang, lv)));
