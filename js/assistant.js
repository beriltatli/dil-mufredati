// Dil Asistanı: siteye gömülü verilerde arama yapan basit soru-cevap kutusu + ücretsiz çeviri.
// Dış bir AI servisine bağlı değildir, key/hesap gerektirmez — tamamen bu dosyadaki mantıkla çalışır.
// data.js ve app.js'ten sonra yüklenmelidir (FOUNDATION_EN, TENSES_DAYS vb. globallerini kullanır).

(function(){

  // ---------- 1) Arama indeksi: tüm kelime/konu verilerini tek bir listede topla ----------
  function buildIndex(){
    const idx = [];

    FOUNDATION_EN.forEach(([cat, words])=>{
      words.forEach(([w, tr])=> idx.push({ term:w, tr, group:"Temel", tab:"fnd" }));
    });
    IRREGULAR_VERBS.forEach(([v1,v2,v3,tr])=>{
      idx.push({ term:`${v1} (V1)`, tr:`${tr} — V2: ${v2}, V3: ${v3}`, group:"Düzensiz Fiil", tab:"fnd" });
    });

    TENSES_DAYS.forEach(([level, day, topic, rules, examples, vocab])=>{
      idx.push({ term:topic, tr:`Zamanlar · Seviye ${level} · Gün ${day}`, group:"Zamanlar Konu", tab:"tn", day });
      vocab.forEach(([w, tr])=> idx.push({ term:w, tr, group:`Zamanlar (${topic})`, tab:"tn", day }));
    });

    GRAMMAR_DAYS.forEach(([level, day, topic, rules, examples, vocab, extra])=>{
      idx.push({ term:topic, tr:`Dil Bilgisi · Seviye ${level} · Gün ${day}`, group:"Dil Bilgisi Konu", tab:"gm", day });
      vocab.forEach(([w, tr])=> idx.push({ term:w, tr, group:`Dil Bilgisi (${topic})`, tab:"gm", day }));
      if(extra) extra.forEach(([w, tr])=> idx.push({ term:w, tr, group:`Deyim/Kalıp (${topic})`, tab:"gm", day }));
    });

    const A = ACADEMIC_EN;
    A.verbs.forEach(([w,tr])=> idx.push({ term:w, tr, group:"Akademik Fiil", tab:"ac" }));
    A.nouns.forEach(([w,tr])=> idx.push({ term:w, tr, group:"Akademik İsim", tab:"ac" }));
    A.adjectives.forEach(([w,tr])=> idx.push({ term:w, tr, group:"Akademik Sıfat", tab:"ac" }));
    A.linkers.forEach(([w,tr])=> idx.push({ term:w, tr, group:"Akademik Bağlaç", tab:"ac" }));
    A.collocations.forEach(([w,tr])=> idx.push({ term:w, tr, group:"Akademik Kolokasyon", tab:"ac" }));
    A.hedging.forEach(([w,tr])=> idx.push({ term:w, tr, group:"Hedge Dili", tab:"ac" }));

    ENGINEERING_EN.forEach(([cat, words])=>{
      words.forEach(([w, tr])=> idx.push({ term:w, tr, group:`Mühendislik (${cat})`, tab:"eng" }));
    });

    DE_DAYS.forEach(([week, day, topic, rules, examples, nouns, extra])=>{
      idx.push({ term:topic, tr:`Almanca · Hafta ${week} · Gün ${day}`, group:"Almanca Konu", tab:"de", day });
      nouns.forEach(([w, art, plural, tr])=> idx.push({ term:w, tr:`${tr} (${art})`, group:`Almanca (${topic})`, tab:"de", day }));
      if(extra) extra.forEach(([w, tr])=> idx.push({ term:w, tr, group:`Almanca (${topic})`, tab:"de", day }));
    });

    return idx;
  }

  let INDEX = null;
  function getIndex(){ if(!INDEX) INDEX = buildIndex(); return INDEX; }

  function normalize(s){
    return (s||"").toLocaleLowerCase("tr").trim();
  }

  function search(query){
    const q = normalize(query).replace(/[?.!,]/g,"").trim();
    if(!q) return [];
    // basit dolgu kelimeleri temizle ("ne demek", "nedir" vb. sorularda asıl terimi bulmaya çalış)
    const cleaned = q
      .replace(/\bne demek\b/g,"")
      .replace(/\bnedir\b/g,"")
      .replace(/\banlamı\b/g,"")
      .replace(/\bkaç\b.*$/g,"")
      .trim();
    const term = cleaned || q;
    const idx = getIndex();
    const exact = idx.filter(e => normalize(e.term) === term || normalize(e.tr).includes(term) && normalize(e.tr).split(/[,/·()]/).some(p=>p.trim()===term));
    const partial = idx.filter(e => normalize(e.term).includes(term) || normalize(e.tr).includes(term));
    const seen = new Set();
    const merged = [];
    [...exact, ...partial].forEach(e=>{
      const key = e.term+"|"+e.group;
      if(!seen.has(key)){ seen.add(key); merged.push(e); }
    });
    return merged.slice(0, 8);
  }

  const TAB_LABEL = { fnd:"Temel", tn:"Zamanlar", gm:"Dil Bilgisi", ac:"Akademik", eng:"Mühendislik", de:"Almanca" };

  function answerHTML(query){
    const results = search(query);
    if(results.length === 0){
      return `<div class="ai-msg ai-bot">"${escapeHTML(query)}" için müfredatta bir eşleşme bulamadım. Farklı bir kelimeyle ya da sadece kelimenin kendisiyle (İngilizce/Almanca) deneyebilirsin.</div>`;
    }
    let html = `<div class="ai-msg ai-bot"><b>"${escapeHTML(query)}"</b> için bulduklarım:</div>`;
    results.forEach(r=>{
      const goto = r.day
        ? `<span class="ai-goto" data-tab="${r.tab}" data-day="${r.day}">${TAB_LABEL[r.tab]} · Gün ${r.day} → git</span>`
        : `<span class="ai-goto" data-tab="${r.tab}">${TAB_LABEL[r.tab]} sekmesine git</span>`;
      html += `<div class="ai-result">
        <div class="ai-result-term">${escapeHTML(r.term)}</div>
        <div class="ai-result-tr">${escapeHTML(r.tr)}</div>
        <div class="ai-result-meta">${escapeHTML(r.group)} · ${goto}</div>
      </div>`;
    });
    return html;
  }

  function escapeHTML(s){
    return String(s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }

  // ---------- 2) Ücretsiz çeviri (MyMemory API, key gerektirmez) ----------
  async function translate(text, langpair){
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langpair}`;
    const res = await fetch(url);
    if(!res.ok) throw new Error("Çeviri servisine ulaşılamadı");
    const data = await res.json();
    if(!data || !data.responseData) throw new Error("Beklenmeyen yanıt");
    return data.responseData.translatedText;
  }

  // ---------- 3) Widget DOM ----------
  function buildWidget(){
    const wrap = document.createElement("div");
    wrap.id = "aiWidget";
    wrap.innerHTML = `
      <button id="aiFab" title="Dil Asistanı" aria-label="Dil Asistanı">💬</button>
      <div id="aiPanel" class="hidden">
        <div class="ai-head">
          <span>🤖 Dil Asistanı</span>
          <button id="aiClose" aria-label="Kapat">✕</button>
        </div>
        <div class="ai-switch">
          <button class="ai-switchbtn active" data-mode="ask">Soru Sor</button>
          <button class="ai-switchbtn" data-mode="translate">Çevir</button>
        </div>
        <div id="aiAsk" class="ai-mode">
          <div id="aiMsgs" class="ai-msgs">
            <div class="ai-msg ai-bot">Merhaba! Bana müfredattaki bir kelimeyi, konuyu veya "present perfect ne demek" gibi bir soru sorabilirsin. Bu, gerçek zamanlı bir AI değil — sitedeki verilerde arama yapan ücretsiz bir yardımcı.</div>
          </div>
          <div class="ai-inputrow">
            <input id="aiInput" type="text" placeholder="Bir kelime ya da konu yaz...">
            <button id="aiSend">Gönder</button>
          </div>
        </div>
        <div id="aiTranslate" class="ai-mode hidden">
          <div class="ai-tr-row">
            <select id="aiLangPair">
              <option value="en|tr">İngilizce → Türkçe</option>
              <option value="tr|en">Türkçe → İngilizce</option>
              <option value="de|tr">Almanca → Türkçe</option>
              <option value="tr|de">Türkçe → Almanca</option>
            </select>
          </div>
          <textarea id="aiTrInput" placeholder="Çevrilecek metni yaz..."></textarea>
          <button id="aiTrBtn">Çevir</button>
          <div id="aiTrResult" class="ai-tr-result"></div>
          <div class="ai-tr-note">Ücretsiz bir çeviri servisi kullanılıyor; kısa metinlerde daha güvenilirdir.</div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const fab = wrap.querySelector("#aiFab");
    const panel = wrap.querySelector("#aiPanel");
    const closeBtn = wrap.querySelector("#aiClose");
    fab.addEventListener("click", ()=> panel.classList.toggle("hidden"));
    closeBtn.addEventListener("click", ()=> panel.classList.add("hidden"));

    // mod değiştirme (Soru Sor / Çevir)
    wrap.querySelectorAll(".ai-switchbtn").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        wrap.querySelectorAll(".ai-switchbtn").forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.dataset.mode;
        wrap.querySelector("#aiAsk").classList.toggle("hidden", mode!=="ask");
        wrap.querySelector("#aiTranslate").classList.toggle("hidden", mode!=="translate");
      });
    });

    // soru-cevap
    const msgs = wrap.querySelector("#aiMsgs");
    const input = wrap.querySelector("#aiInput");
    function ask(){
      const q = input.value.trim();
      if(!q) return;
      const userMsg = document.createElement("div");
      userMsg.className = "ai-msg ai-user";
      userMsg.textContent = q;
      msgs.appendChild(userMsg);
      const botWrap = document.createElement("div");
      botWrap.innerHTML = answerHTML(q);
      while(botWrap.firstChild) msgs.appendChild(botWrap.firstChild);
      input.value = "";
      msgs.scrollTop = msgs.scrollHeight;
    }
    wrap.querySelector("#aiSend").addEventListener("click", ask);
    input.addEventListener("keydown", e=>{ if(e.key==="Enter") ask(); });

    // sonuçlardaki "git" linkleri
    msgs.addEventListener("click", e=>{
      const el = e.target.closest(".ai-goto");
      if(!el) return;
      const tab = el.dataset.tab;
      const day = el.dataset.day;
      if(typeof showTab === "function") showTab(tab);
      if(day && typeof goToSource === "function"){
        setTimeout(()=> goToSource(tab, Number(day)), 80);
      }
      panel.classList.add("hidden");
    });

    // çeviri
    const trBtn = wrap.querySelector("#aiTrBtn");
    const trInput = wrap.querySelector("#aiTrInput");
    const trResult = wrap.querySelector("#aiTrResult");
    const langSel = wrap.querySelector("#aiLangPair");
    trBtn.addEventListener("click", async ()=>{
      const text = trInput.value.trim();
      if(!text) return;
      trResult.textContent = "Çevriliyor...";
      trBtn.disabled = true;
      try{
        const out = await translate(text, langSel.value);
        trResult.textContent = out;
      }catch(err){
        trResult.textContent = "Çeviri alınamadı. İnternet bağlantını kontrol et ya da daha kısa bir metin dene.";
      }finally{
        trBtn.disabled = false;
      }
    });
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", buildWidget);
  } else {
    buildWidget();
  }
})();
