/* =========================================================
   CLUEGG — Sidang (tes akhir setelah kasus terpecahkan)

   Alur kasus:  Briefing → TKP → Deduksi → SIDANG
   Pemain menjadi saksi ahli. Jaksa mengajukan 3 pertanyaan berupa
   situasi baru. Jawaban pertama yang dihitung:
     benar → cap "DITERIMA", salah → cap "KEBERATAN" + penjelasan.
   Akhirnya hakim membacakan vonis (Saksi Ahli / Saksi Terpercaya /
   Kesaksian Diragukan).

   Tata letak: adegan (jaksa · hakim · saksi, yang sedang bicara menyala)
   di atas; pertanyaan di tengah; panel "Berkas Persidangan" di kanan
   (status pertanyaan, bukti kunci, keterangan vonis).

   Hasil disimpan di browser: localStorage "cluegg-quiz-v1"
     { <kasus>: { best, last, total, attempts, at } }
   lalu ditampilkan di dashboard. Isi soal ada di js/sidang-<kasus>.js.
   Dimuat tanpa defer setelah js/briefing.js.
   ========================================================= */
(function () {
  const data = window.ClueggSidangData;
  const main = document.querySelector("main.game-shell");
  if (!data || !main) return;

  const KEY = "cluegg-quiz-v1";
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const Q = data.questions, N = Q.length;
  const VERDICT = [
    { min: N, title: "Saksi Ahli", text: "Pengadilan menerima seluruh kesaksianmu. Kamu benar-benar memahami kasus ini." },
    { min: N - 1, title: "Saksi Terpercaya", text: "Kesaksianmu hampir sempurna. Pelajari lagi bagian yang keliru, lalu ulangi sidang untuk meraih gelar Saksi Ahli." },
    { min: 0, title: "Kesaksian Diragukan", text: "Pengadilan belum yakin. Buka lagi Ruang Briefing dan coba TKP sekali lagi sebelum bersaksi ulang." }
  ];

  /* ---------- Tokoh: siluet kertas (bukan emoji) ----------
     Kepala & badan bergaya potongan kertas; tiap tokoh punya satu ciri:
     jaksa bertopi fedora & berdasi kuning, hakim bertoga, saksi acak (rambut & baju). */
  const PAPER = "#f3ead7", INK = "#2a241c", LINE = 'stroke="#1a120a" stroke-width="1.5"';
  const bust = (shirt, extra = "", hair = "") =>
    `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 64c0-17 11-24 26-24s26 7 26 24z" fill="${shirt}" ${LINE}/>` +
    `<circle cx="32" cy="24" r="12" fill="${PAPER}" ${LINE}/>${hair}${extra}</svg>`;
  const FIG = {
    jaksa: () => bust(INK,
      '<path d="M26 41l6 11 6-11z" fill="#fff7e8"/><path d="M31 44h2l1.5 10-2.5 3-2.5-3z" fill="#ffb703"/>',
      '<path d="M13 17c6-4 32-4 38 0-6 2.5-32 2.5-38 0z" fill="' + INK + '"/><path d="M21 16l2-10c2-3 16-3 18 0l2 10z" fill="' + INK + '"/><path d="M21.6 13h20.8l.6 3H21z" fill="#ffb703"/>'),
    hakim: () => bust("#15120e",
      '<path d="M27 40h10l-1.5 10h-7z" fill="#fff7e8"/><path d="M32 40v10" stroke="#c9bda3" stroke-width="1"/>',
      '<path d="M20 22c0-12 24-12 24 0-3-5-21-5-24 0z" fill="' + INK + '"/>'),
    saksi: () => {
      const shirts = ["#4cc9f0", "#57cc99", "#c77dff", "#e0a33a"];
      const hairs = [
        '<path d="M20 22c0-12 24-12 24 0-4-6-20-6-24 0z" fill="' + INK + '"/>',
        '<path d="M19 24c-2-16 28-16 26 0l1 14c-4-2-4-8-4-12-4-8-16-8-20 0 0 4 0 10-4 12z" fill="' + INK + '"/>',
        '<path d="M20 22c0-12 24-12 24 0-4-6-20-6-24 0z" fill="' + INK + '"/><circle cx="32" cy="9" r="5" fill="' + INK + '"/>',
        '<path d="M19 21c0-12 26-12 26 0z" fill="#ffb703"/><path d="M43 19h11v3H43z" fill="#ffb703"/>'
      ];
      const pick = (a) => a[Math.floor(Math.random() * a.length)];
      return bust(pick(shirts), "", pick(hairs));
    }
  };
  const ICON = {
    gavel: '<path d="m14 6 4 4M9 11l6-6 4 4-6 6zM11 13l-7 7M4 21h9"/>',
    scale: '<path d="M12 4v16M7.5 20h9M5 7h14"/><path d="M5 7 2.5 13a2.5 2.5 0 0 0 5 0z"/><path d="m19 7-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
    ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    no: '<path d="M6 6l12 12M18 6 6 18"/>',
    cur: '<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>',
    wait: '<circle cx="12" cy="12" r="4"/>'
  };
  const icon = (k) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

  /* ---------- Kerangka ruang sidang ---------- */
  const root = el("section", "sidang");
  root.setAttribute("aria-label", "Ruang sidang");
  const titleText = (document.querySelector(".game-title h1") || {}).textContent || "";
  const formula = (document.querySelector("#solved .secret-formula") || {}).textContent || "";
  root.innerHTML = `
    <div class="court-scene" aria-hidden="true">
      <div class="court-person jaksa"><span class="cp-ico">${FIG.jaksa()}</span><span class="cp-name">Jaksa</span></div>
      <div class="court-person hakim"><span class="cp-ico">${FIG.hakim()}</span><span class="cp-name">Hakim</span><span class="gavel">${icon("gavel")}</span></div>
      <div class="court-person saksi"><span class="cp-ico"></span><span class="cp-name">Kamu · Saksi</span></div>
    </div>
    <div class="court-main">
      <div class="court-body"></div>
      <aside class="court-file" aria-label="Berkas persidangan">
        <p class="cf-title">Berkas persidangan</p>
        <p class="cf-case">${titleText}</p>
        <ol class="cf-list"></ol>
        ${formula ? `<div class="cf-evidence"><span>Bukti kunci</span><b>${formula}</b><small>Gunakan temuanmu ini untuk menjawab.</small></div>` : ""}
        <div class="cf-legend"><span><b>${N}/${N}</b> Saksi Ahli</span><span><b>${N - 1}/${N}</b> Saksi Terpercaya</span><span><b>≤ ${N - 2}/${N}</b> Kesaksian Diragukan</span></div>
      </aside>
    </div>`;
  main.append(root);
  const body = root.querySelector(".court-body");
  const fileList = root.querySelector(".cf-list");

  let idx = 0, results = [], order = [], phase = "intro";
  // XP sidang dihitung dari nilai terbaik: kesaksian benar hanya memberi XP jika melampaui rekor sebelumnya
  let prevBest = 0;
  const startAttempt = () => { idx = 0; results = []; prevBest = (read(KEY)[data.id] || {}).best || 0; ask(); };

  // Siapa yang sedang bicara di adegan (jaksa saat bertanya, hakim saat memutus)
  function speaker(who) {
    root.querySelectorAll(".court-person").forEach((p) => p.classList.toggle("speaking", p.classList.contains(who)));
  }

  function renderFile() {
    fileList.innerHTML = "";
    for (let i = 0; i < N; i++) {
      const st = results[i] === true ? "ok" : results[i] === false ? "no" : phase === "ask" && i === idx ? "cur" : "";
      const mark = icon(st || "wait");
      const txt = { ok: "Diterima", no: "Keberatan", cur: "Sedang ditanyakan", "": "Menunggu" }[st];
      fileList.append(el("li", st, `<span class="cf-mark">${mark}</span><span>Pertanyaan ${i + 1}</span><small>${txt}</small>`));
    }
  }

  function progress() {
    const dots = el("div", "court-progress");
    dots.setAttribute("aria-label", `Pertanyaan ${Math.min(idx + 1, N)} dari ${N}`);
    for (let i = 0; i < N; i++) dots.append(el("i", results[i] === true ? "ok" : results[i] === false ? "no" : i === idx ? "cur" : ""));
    return dots;
  }

  function renderIntro() {
    phase = "intro";
    speaker("hakim");
    body.innerHTML = "";
    body.classList.remove("is-ask");
    const best = (read(KEY)[data.id] || {}).best;
    body.append(
      el("p", "eyebrow", "Sidang pembuktian"),
      el("h2", "court-title", titleText),
      el("div", "court-bubble hakim-say", `<b>Hakim:</b> ${data.intro} Jawab ${N} pertanyaan jaksa. Jawaban pertamamu yang dicatat.`),
      best != null ? el("p", "court-note", `Catatan sebelumnya: <b>${best}/${N}</b> kesaksian diterima.`) : el("span")
    );
    const go = el("button", "btn btn-primary court-go", "Mulai bersaksi");
    go.type = "button";
    go.addEventListener("click", startAttempt);
    const row = el("div", "court-actions");
    row.append(go);
    body.append(row);
    renderFile();
    body.querySelector("h2").tabIndex = -1;
    body.querySelector("h2").focus({ preventScroll: true });
  }

  function ask() {
    phase = "ask";
    speaker("jaksa");
    const q = Q[idx];
    order = shuffle(q.choices); // urutan pilihan diacak agar jawaban benar tidak selalu di posisi yang sama
    body.innerHTML = "";
    body.classList.add("is-ask"); // rata atas: pertanyaan tidak bergeser saat hasil muncul
    body.append(progress());
    const bubble = el("div", "court-bubble jaksa-say", `<b>Jaksa · Pertanyaan ${idx + 1} dari ${N}:</b> ${q.q}`);
    bubble.tabIndex = -1;
    body.append(bubble);
    const grid = el("div", "court-choices");
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Jawaban saksi");
    order.forEach((c, i) => {
      const b = el("button", "court-choice", `<span class="cc-key">${"ABCD"[i]}</span><span>${c.t}</span>`);
      b.type = "button";
      b.addEventListener("click", () => answer(c, b, grid));
      grid.append(b);
    });
    body.append(grid, el("div", "court-result"));
    body.scrollTop = 0;
    renderFile();
    bubble.focus({ preventScroll: true });
  }

  function answer(choice, btn, grid) {
    if (results[idx] !== undefined) return;
    const ok = !!choice.ok;
    results[idx] = ok;
    if (ok && window.Cluegg && results.filter(Boolean).length > prevBest) Cluegg.xp(Cluegg.XP.court, "Kesaksian diterima di sidang");
    phase = "answered";
    speaker(ok ? "hakim" : "jaksa");
    grid.querySelectorAll(".court-choice").forEach((b, i) => {
      b.disabled = true;
      if (order[i].ok) b.classList.add("right");
    });
    if (!ok) btn.classList.add("wrong");
    const res = body.querySelector(".court-result");
    res.className = "court-result show " + (ok ? "ok" : "no");
    res.setAttribute("aria-live", "assertive");
    res.innerHTML = `<span class="court-stamp">${ok ? "DITERIMA" : "KEBERATAN"}</span>
      <p><b>${ok ? "Hakim: Kesaksian diterima." : "Jaksa: Keberatan, Yang Mulia."}</b> ${Q[idx].explain}</p>`;
    const next = el("button", "btn btn-primary", idx < N - 1 ? "Pertanyaan berikutnya →" : "Dengarkan vonis");
    next.type = "button";
    next.addEventListener("click", () => { idx++; idx < N ? ask() : verdict(); });
    res.append(next);
    body.querySelector(".court-progress").replaceWith(progress());
    renderFile();
    next.focus({ preventScroll: true });
    // Di layar kecil hasil bisa berada di bawah pilihan: gulir panel sampai hasil terlihat
    requestAnimationFrame(() => res.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  }

  function verdict() {
    phase = "verdict";
    speaker("hakim");
    const score = results.filter(Boolean).length;
    const v = VERDICT.find((x) => score >= x.min);
    const all = read(KEY), prev = all[data.id] || {};
    all[data.id] = {
      best: Math.max(prev.best || 0, score), last: score, total: N,
      attempts: (prev.attempts || 0) + 1, at: new Date().toISOString()
    };
    write(KEY, all);
    document.dispatchEvent(new CustomEvent("cluegg:quiz", { detail: { id: data.id, score, total: N } }));

    root.classList.add("gavel-hit");
    setTimeout(() => root.classList.remove("gavel-hit"), 900);
    body.innerHTML = "";
    body.classList.remove("is-ask");
    // Skor sudah tertulis di kartu vonis, jadi titik kemajuan tidak ditampilkan lagi di sini
    const card = el("div", "court-verdict");
    card.innerHTML = `
      <p class="eyebrow">Vonis pengadilan</p>
      <div class="verdict-icon" aria-hidden="true">${icon("scale")}</div>
      <h2>${v.title}</h2>
      <p class="verdict-score"><b>${score}/${N}</b> kesaksian diterima</p>
      <p>${v.text}</p>`;
    card.querySelector("h2").tabIndex = -1;
    const acts = el("div", "court-actions");
    const again = el("button", "btn btn-ghost", "Ulangi sidang");
    again.type = "button";
    again.addEventListener("click", startAttempt);
    const done = el("a", "btn btn-primary", "Kembali ke papan kasus →");
    done.href = "index.html#kasus";
    // Untuk member, tautan papan kasus diarahkan ke dashboard (sama seperti akun.js)
    if (document.documentElement.classList.contains("is-member")) { done.href = "dashboard.html#kursus"; done.textContent = "Kembali ke dashboard →"; }
    if (score < N - 1) {
      const brief = el("button", "btn btn-ghost", "Buka briefing");
      brief.type = "button";
      brief.addEventListener("click", () => document.querySelector('.game-stepper [data-s="briefing"] .step-btn')?.click());
      acts.append(brief);
    }
    // Tamu: demo baru benar-benar selesai setelah sidang. Ajakan mendaftar muncul di sini
    // (bukan di pop-up rahasia), dan tombol utamanya menjadi "Daftar & simpan hasil".
    if (!document.documentElement.classList.contains("is-member")) {
      card.append(el("p", "verdict-cta", "<b>Demo selesai.</b> Daftar gratis untuk menyimpan hasil ini dan membuka dua bidang lain."));
      done.href = "masuk.html#daftar";
      done.textContent = "Daftar & simpan hasil →";
    }
    acts.append(again, done);
    card.append(acts);
    body.append(card);
    renderFile();
    card.querySelector("h2").focus({ preventScroll: true });
    if (window.Cluegg) Cluegg.toast(`Vonis: ${v.title} (${score}/${N})`);
    updateStepper();
  }

  /* ---------- Masuk / keluar ruang sidang ---------- */
  const solvedEl = document.getElementById("solved");
  const isSolved = () => !!(solvedEl && solvedEl.classList.contains("show"));
  const briefed = () => !window.ClueggBriefing || window.ClueggBriefing.isDone();
  const canEnter = () => isSolved() && briefed();
  function enter() {
    if (!canEnter()) return;
    if (solvedEl) solvedEl.classList.add("dismissed");
    main.classList.remove("stage-briefing");
    main.classList.add("stage-sidang");
    // Saksi digambarkan sebagai orang acak (gaya rambut & warna baju) setiap kali masuk sidang
    root.querySelector(".saksi .cp-ico").innerHTML = FIG.saksi();
    renderIntro();
    document.dispatchEvent(new Event("cluegg:stage"));
  }
  function leave() {
    main.classList.remove("stage-sidang");
    window.dispatchEvent(new Event("resize"));
    document.dispatchEvent(new Event("cluegg:stage"));
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && main.classList.contains("stage-sidang")) leave(); });

  // Pintu masuk saat kasus baru terpecahkan: tombol di pop-up "Rahasia di dalam cangkang"
  const acts = solvedEl && solvedEl.querySelector(".solved-actions");
  if (acts) {
    const b = el("button", "btn btn-primary court-entry", "Maju ke Sidang");
    b.type = "button";
    b.addEventListener("click", enter);
    acts.prepend(b);
  }

  /* ---------- Langkah ke-4 di navigasi tahap ---------- */
  const stepper = document.querySelector(".game-stepper");
  const li = el("li");
  li.dataset.s = "sidang";
  const stepBtn = el("button", "step-btn", '<span class="step-n">4</span><span class="step-lbl">Sidang</span>');
  stepBtn.type = "button";
  stepBtn.addEventListener("click", () => { if (!main.classList.contains("stage-sidang")) enter(); });
  li.append(stepBtn);
  if (stepper) stepper.append(li);

  function updateStepper() {
    const inCourt = main.classList.contains("stage-sidang");
    const rec = read(KEY)[data.id];
    li.className = inCourt ? "current" : rec ? "done" : "";
    stepBtn.disabled = !canEnter();
    stepBtn.title = canEnter() ? "Masuk ruang sidang" : !briefed() ? "Selesaikan briefing dulu" : "Terkunci: pecahkan kasus dulu";
    stepBtn.setAttribute("aria-label", `4. Sidang: ${stepBtn.title}`);
    if (inCourt) stepBtn.setAttribute("aria-current", "step"); else stepBtn.removeAttribute("aria-current");
  }
  document.addEventListener("cluegg:stage", updateStepper);
  if (solvedEl) new MutationObserver(updateStepper).observe(solvedEl, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("DOMContentLoaded", updateStepper);
  updateStepper();
})();
