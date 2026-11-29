/* Ruang Briefing — Berkas #02 Matematika: Sinyal Gelombang Misterius
   Satu barang bukti untuk setiap huruf di y = A · sin(Bx + C):
   A (tinggi), B (kerapatan / periode), C (pergeseran). Bersama-sama
   ketiganya menyiapkan pemain untuk TKP dan ketiga soal sidang.
   Angka contoh dan soal sengaja berbeda dari jawaban TKP (2, 1,5, π/2)
   dan dari soal sidang (3·sin x, sin 2x, geser kiri π/2). */
(function () {
  const num = (n, d = 1) => n.toLocaleString("id-ID", { maximumFractionDigits: d });
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  // k · π/4 → teks pecahan, mis. 2 → "π/2", -3 → "−3π/4", 8 → "2π"
  const PI4 = (k) => {
    if (k === 0) return "0";
    const g = gcd(Math.abs(k), 4), n = Math.abs(k) / g, d = 4 / g;
    return (k < 0 ? "−" : "") + (n === 1 ? "" : n) + "π" + (d === 1 ? "" : "/" + d);
  };

  // Garis grafik di SVG: x dari a..b dipetakan dengan X(), y dengan Y()
  function path(fn, a, b, X, Y, n = 200) {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n;
      d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(fn(x)).toFixed(1);
    }
    return d;
  }
  const set = (e, a) => Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v));

  window.ClueggBriefingData = {
    id: "gelombang",
    outro: "Di TKP, tiru sinyal misterius satu huruf demi satu huruf: <b>baca tinggi puncaknya</b> untuk A, <b>ukur jarak antarpuncaknya</b> untuk B, lalu <b>geser dengan C</b> sampai puncaknya tepat menumpuk.",
    formula: `
      <p class="bf-title">🗂️ Kartu Rumus · y = A · sin(Bx + C)</p>
      <dl>
        <div><dt>A</dt><dd><b>Tinggi.</b> Puncak di A, lembah di −A.</dd></div>
        <div><dt>B</dt><dd><b>Kerapatan.</b> Periode T = 2π / B. Makin besar B, makin rapat.</dd></div>
        <div><dt>C</dt><dd><b>Geser.</b> C positif ke <b>kiri</b>, C negatif ke <b>kanan</b>, sejauh C / B.</dd></div>
      </dl>`,
    evidence: [
      /* ---------- A: amplitudo ---------- */
      {
        icon: "↕️",
        title: "Tinggi Sinyal: Huruf A",
        text:
          "<p><b>sin(x)</b> adalah tinggi sebuah titik yang berputar di lingkaran berjari-jari 1. Karena itu nilainya selalu di antara <b>−1 dan 1</b>.</p>" +
          "<p>Pada <b>y = A · sin(x)</b>, semua tinggi itu dikali A. Lingkarannya seolah membesar menjadi berjari-jari A, sehingga puncak naik ke <b>A</b> dan lembah turun ke <b>−A</b>. Geser A dan bandingkan dengan sin(x) yang putus-putus.</p>",
        takeaway: "A = tinggi puncak. Grafik y = A · sin(x) naik-turun di antara −A dan A.",
        question: {
          prompt: "Berapa <b>tinggi puncak</b> grafik y = 2,5 · sin(x)?",
          choices: [
            { t: "2,5", ok: true },
            { t: "1", why: "1 adalah puncak sin(x) biasa. Angka 2,5 di depan sinus mengalikan semua tinggi." },
            { t: "5", why: "5 adalah jarak dari lembah (−2,5) ke puncak (2,5). Tinggi puncak diukur dari garis 0." },
            { t: "2,5π", why: "π adalah ukuran pada sumbu x. A hanya mengubah tinggi, bukan lebar gelombang." }
          ]
        },
        widget(box) {
          const CX = 78, CY = 115, U = 24, GX0 = 172, GX1 = 390;
          const X = (x) => GX0 + (x / (2 * Math.PI)) * (GX1 - GX0), Y = (y) => CY - y * U;
          let ticks = "";
          [[1, "π/2"], [2, "π"], [3, "3π/2"], [4, "2π"]].forEach(([k, t]) => (ticks += `<text x="${X((k * Math.PI) / 2)}" y="222" text-anchor="middle">${t}</text>`));
          box.innerHTML = `
            <svg class="bw-svg" viewBox="0 0 400 230" role="img" aria-label="Lingkaran berjari-jari A dan grafik y = A · sin(x)">
              <line class="ln-axis" x1="6" y1="${CY}" x2="${GX1}" y2="${CY}"/>
              <circle cx="${CX}" cy="${CY}" r="${U}" fill="none" class="ln-grid ln-dash" style="stroke:rgba(255,247,232,.35);stroke-width:1.5"/>
              <path class="ln-grid ln-dash" style="stroke:rgba(255,247,232,.35);stroke-width:1.5" d="${path(Math.sin, 0, 2 * Math.PI, X, Y)}"/>
              ${ticks}
              <circle data-k="ring" cx="${CX}" cy="${CY}" fill="none" class="ln-cyan" style="stroke-width:2"/>
              <line data-k="rad" class="ln-cyan" x1="${CX}" y1="${CY}" x2="${CX}"/>
              <path data-k="wave" class="ln-yolk"/>
              <line data-k="link" class="ln-grid ln-dash" style="stroke:rgba(255,183,3,.55)" x1="${CX}" x2="${X(Math.PI / 2)}"/>
              <line data-k="top" class="ln-grid" x1="${GX0}" x2="${GX1}" style="stroke:rgba(255,183,3,.35)"/>
              <line data-k="bot" class="ln-grid" x1="${GX0}" x2="${GX1}" style="stroke:rgba(255,183,3,.35)"/>
              <circle data-k="pt" cx="${CX}" r="6" class="fill-yolk"/>
              <circle data-k="gpt" cx="${X(Math.PI / 2)}" r="6" class="fill-yolk"/>
              <text data-k="tTop" x="${GX1}" text-anchor="end" class="t-strong"></text>
              <text data-k="tBot" x="${GX1}" text-anchor="end" class="t-strong"></text>
            </svg>
            <label class="bw-control"><span>A (amplitudo) <output>1</output></span><input type="range" min="0.5" max="3" step="0.5" value="1" aria-label="Nilai A"></label>
            <p class="bw-readout" aria-live="polite"></p>`;
          const q = (k) => box.querySelector(`[data-k="${k}"]`);
          const inp = box.querySelector("input"), out = box.querySelector("output"), ro = box.querySelector(".bw-readout");
          function upd() {
            const A = +inp.value, top = Y(A), bot = Y(-A);
            set(q("ring"), { r: A * U });
            set(q("rad"), { y2: top });
            q("wave").setAttribute("d", path((x) => A * Math.sin(x), 0, 2 * Math.PI, X, Y));
            set(q("link"), { y1: top, y2: top });
            set(q("top"), { y1: top, y2: top });
            set(q("bot"), { y1: bot, y2: bot });
            set(q("pt"), { cy: top });
            set(q("gpt"), { cy: top });
            set(q("tTop"), { y: top - 8 }); q("tTop").textContent = "puncak = " + num(A);
            set(q("tBot"), { y: bot + 18 }); q("tBot").textContent = "lembah = −" + num(A);
            out.textContent = num(A);
            ro.innerHTML = `y = ${num(A)} · sin(x): puncak <b style="color:var(--yolk)">${num(A)}</b>, lembah <b style="color:var(--yolk)">−${num(A)}</b>`;
          }
          inp.addEventListener("input", upd);
          upd();
        }
      },

      /* ---------- B: periode ---------- */
      {
        icon: "🔁",
        title: "Kerapatan Sinyal: Huruf B",
        text:
          "<p>Satu gelombang penuh y = sin(x) panjangnya <b>2π</b>, sama dengan satu putaran lingkaran (360°). Panjang satu gelombang ini disebut <b>periode</b>.</p>" +
          "<p>Pada <b>y = sin(Bx)</b>, titiknya berputar <b>B kali lebih cepat</b>, jadi satu gelombang selesai lebih awal. Periodenya menjadi <b>T = 2π / B</b>. Geser B dan lihat pita kuning: itulah satu gelombang.</p>",
        takeaway: "Periode T = 2π / B. Makin besar B, makin pendek periodenya dan makin rapat gelombangnya.",
        question: {
          prompt: "Berapa <b>periode</b> (panjang satu gelombang) dari y = sin(4x)?",
          choices: [
            { t: "π/2", ok: true },
            { t: "4", why: "Periode bukan B itu sendiri. Masukkan ke rumus T = 2π / B." },
            { t: "8π", why: "Itu 2π dikali 4. B membagi, bukan mengali: makin besar B, makin pendek periodenya." },
            { t: "2π", why: "2π adalah periode sin(x) biasa (B = 1). Dengan B = 4, gelombangnya 4 kali lebih rapat." }
          ]
        },
        widget(box) {
          const BS = [0.5, 1, 2, 3, 4];
          const T_TXT = { 0.5: "4π", 1: "2π", 2: "π", 3: "2π/3", 4: "π/2" };
          const X0 = 30, X1 = 385, YC = 100, U = 52, XMAX = 4 * Math.PI;
          const X = (x) => X0 + (x / XMAX) * (X1 - X0), Y = (y) => YC - y * U;
          let ticks = `<text x="${X0}" y="186" text-anchor="middle">0</text>`;
          for (let k = 1; k <= 4; k++) ticks += `<line class="ln-grid" x1="${X(k * Math.PI)}" y1="38" x2="${X(k * Math.PI)}" y2="166"/><text x="${X(k * Math.PI)}" y="186" text-anchor="middle">${k === 1 ? "" : k}π</text>`;
          box.innerHTML = `
            <svg class="bw-svg" viewBox="0 0 400 230" role="img" aria-label="Grafik y = sin(Bx) dengan pita satu periode">
              ${ticks}
              <rect data-k="band" class="band" x="${X0}" y="38" height="128"/>
              <line class="ln-axis" x1="${X0}" y1="${YC}" x2="${X1}" y2="${YC}"/>
              <path class="ln-grid ln-dash" style="stroke:rgba(255,247,232,.35);stroke-width:1.5" d="${path(Math.sin, 0, XMAX, X, Y, 240)}"/>
              <path data-k="wave" class="ln-yolk"/>
              <line data-k="br" class="ln-cyan" y1="206" y2="206" x1="${X0}" style="stroke-width:2"/>
              <line class="ln-cyan" x1="${X0}" x2="${X0}" y1="199" y2="213" style="stroke-width:2"/>
              <line data-k="brEnd" class="ln-cyan" y1="199" y2="213" style="stroke-width:2"/>
              <text data-k="tT" y="200" class="t-strong"></text>
            </svg>
            <label class="bw-control"><span>B (frekuensi sudut) <output>1</output></span><input type="range" min="0" max="${BS.length - 1}" step="1" value="1" aria-label="Nilai B"></label>
            <p class="bw-readout" aria-live="polite"></p>`;
          const q = (k) => box.querySelector(`[data-k="${k}"]`);
          const inp = box.querySelector("input"), out = box.querySelector("output"), ro = box.querySelector(".bw-readout");
          function upd() {
            const B = BS[+inp.value], T = (2 * Math.PI) / B, end = X(Math.min(T, XMAX));
            q("wave").setAttribute("d", path((x) => Math.sin(B * x), 0, XMAX, X, Y, 320));
            set(q("band"), { width: end - X0 });
            set(q("br"), { x2: end });
            set(q("brEnd"), { x1: end, x2: end });
            const tx = q("tT");
            tx.textContent = "T = " + T_TXT[B];
            set(tx, { x: Math.min(end + 8, X1 - 50), "text-anchor": "start" });
            out.textContent = num(B);
            ro.innerHTML = `T = 2π / ${num(B)} = <b style="color:var(--cyan)">${T_TXT[B]}</b> · ada <b>${num(2 * B)}</b> gelombang dalam 4π`;
          }
          inp.addEventListener("input", upd);
          upd();
        }
      },

      /* ---------- C: fase ---------- */
      {
        icon: "↔️",
        title: "Pergeseran Sinyal: Huruf C",
        text:
          "<p>Pada <b>y = sin(x + C)</b>, bentuk gelombangnya sama persis, hanya <b>bergeser ke samping</b>.</p>" +
          "<p>Arahnya sering terbalik dari dugaan. sin(x) mencapai puncak saat x = π/2. Pada sin(x + C), puncak tercapai saat <b>x + C = π/2</b>, yaitu x = π/2 − C. Jadi <b>C positif</b> membuat puncak datang lebih awal (<b>geser ke kiri</b>), sedangkan <b>C negatif</b> menggeser ke <b>kanan</b>.</p>",
        takeaway: "C positif → geser ke kiri sejauh C. C negatif → geser ke kanan. (Jika ada B, jarak gesernya C / B.)",
        question: {
          prompt: "Ke mana grafik y = sin(x − π/4) bergeser dibandingkan y = sin(x)?",
          choices: [
            { t: "Ke kanan sejauh π/4", ok: true },
            { t: "Ke kiri sejauh π/4", why: "Di sini C = −π/4 (negatif). Puncaknya tercapai saat x − π/4 = π/2, yaitu x = 3π/4: lebih lambat, jadi ke kanan." },
            { t: "Ke kanan sejauh π/2", why: "Arahnya benar, tetapi jarak gesernya sama dengan besar C, yaitu π/4." },
            { t: "Tidak bergeser, hanya lebih rendah", why: "Angka yang ditambah atau dikurangi di dalam sinus menggeser ke samping. Yang mengubah tinggi adalah A." }
          ]
        },
        widget(box) {
          const XA = -Math.PI, XB = 3 * Math.PI, X0 = 22, X1 = 388, YC = 118, U = 56;
          const X = (x) => X0 + ((x - XA) / (XB - XA)) * (X1 - X0), Y = (y) => YC - y * U;
          let ticks = "";
          for (let k = -1; k <= 3; k++) ticks += `<line class="ln-grid" x1="${X(k * Math.PI)}" y1="50" x2="${X(k * Math.PI)}" y2="180"/><text x="${X(k * Math.PI)}" y="200" text-anchor="middle">${PI4(4 * k)}</text>`;
          box.innerHTML = `
            <svg class="bw-svg" viewBox="0 0 400 230" role="img" aria-label="Grafik y = sin(x + C) dibandingkan dengan sin(x)">
              <defs><marker id="bw-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--cyan)"/></marker></defs>
              ${ticks}
              <line class="ln-axis" x1="${X0}" y1="${YC}" x2="${X1}" y2="${YC}"/>
              <path class="ln-grid ln-dash" style="stroke:rgba(255,247,232,.35);stroke-width:1.5" d="${path(Math.sin, XA, XB, X, Y, 260)}"/>
              <line class="ln-grid ln-dash" style="stroke:rgba(255,247,232,.4)" x1="${X(Math.PI / 2)}" x2="${X(Math.PI / 2)}" y1="34" y2="${Y(1)}"/>
              <path data-k="wave" class="ln-yolk"/>
              <line data-k="peak" class="ln-yolk ln-dash" y1="34" y2="${Y(1)}" style="stroke-width:1.5"/>
              <line data-k="arrow" class="ln-cyan" y1="34" y2="34" style="stroke-width:2.5" marker-end="url(#bw-arrow)"/>
              <text data-k="tA" y="24" text-anchor="middle" class="t-strong"></text>
            </svg>
            <label class="bw-control"><span>C (fase) <output>0</output></span><input type="range" min="-4" max="4" step="1" value="1" aria-label="Nilai C"></label>
            <p class="bw-readout" aria-live="polite"></p>`;
          const q = (k) => box.querySelector(`[data-k="${k}"]`);
          const inp = box.querySelector("input"), out = box.querySelector("output"), ro = box.querySelector(".bw-readout");
          function upd() {
            const k = +inp.value, C = (k * Math.PI) / 4, px = X(Math.PI / 2 - C), gx = X(Math.PI / 2);
            q("wave").setAttribute("d", path((x) => Math.sin(x + C), XA, XB, X, Y, 260));
            set(q("peak"), { x1: px, x2: px });
            const arrow = q("arrow");
            arrow.style.display = k ? "" : "none";
            set(arrow, { x1: gx, x2: px + (k > 0 ? 4 : -4) });
            const dir = k > 0 ? "kiri" : k < 0 ? "kanan" : "";
            const tA = q("tA");
            tA.textContent = k ? `geser ${dir} ${PI4(Math.abs(k))}` : "tidak bergeser";
            set(tA, { x: Math.min(Math.max((gx + px) / 2, 70), 330) });
            out.textContent = PI4(k);
            ro.innerHTML = k
              ? `Puncak saat x + ${k > 0 ? PI4(k) : "(" + PI4(k) + ")"} = π/2 → x = <b style="color:var(--yolk)">${PI4(2 - k)}</b> · <b style="color:var(--cyan)">geser ${dir} ${PI4(Math.abs(k))}</b>`
              : "C = 0: puncak tetap di x = π/2, sama dengan sin(x).";
          }
          inp.addEventListener("input", upd);
          upd();
        }
      }
    ]
  };
})();
