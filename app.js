(function () {
  "use strict";

  const T = {
    id: {
      eyebrow: "Sistem Pakar · Certainty Factor",
      title: "Sistem Pakar Kesehatan Bibit Ikan",
      sub: "Nilai kesehatan bibit, kondisi kolam, dan jenis pakan, lalu dapatkan prediksi hasil pertumbuhan beserta tingkat kepastiannya.",
      gSeed: "Bibit", gPond: "Kolam", gFeed: "Pakan",
      head: "Bentuk kepala", agility: "Kelincahan", skin: "Warna kulit", defect: "Kecacatan",
      ph: "pH air", temp: "Suhu air (°C)", tempHint: "0–50 °C", feed: "Jenis pakan",
      o: {
        head: ["Runcing", "Gemuk"], agility: ["Lincah", "Lambat"], skin: ["Mengkilap", "Buram"],
        defect: ["Sirip merah", "Moncong putih", "Tidak ada"],
        ph: ["Tinggi", "Netral", "Rendah"], feed: ["Pelet", "Telur", "Usus", "Cacing"],
      },
      conf: "Keyakinan", c: ["Yakin", "Kurang yakin", "Tidak yakin"],
      analyze: "Analisis", reset: "Reset", exHealthy: "Contoh: bibit sehat", exUnhealthy: "Contoh: bibit tidak sehat",
      errMissing: "Lengkapi semua pilihan dan suhu (0–50 °C) terlebih dahulu.",
      emptyT: "Belum ada hasil", emptyB: "Isi formulir lalu tekan Analisis, atau coba salah satu contoh.",
      rSeed: "Kondisi bibit", rPond: "Kondisi kolam", rFinal: "Rekomendasi pertumbuhan",
      certainty: "Kepastian", rule: "Aturan",
      st: {
        "Sehat": "Sehat", "Tidak Sehat": "Tidak sehat", "Tidak Valid": "Tidak valid", "Cukup Baik": "Cukup baik",
        "Baik": "Baik", "Buruk": "Buruk", "Sangat Baik": "Sangat baik", "Netral": "Netral", "Tidak Baik": "Tidak baik",
        "Sangat Tidak Baik": "Sangat tidak baik", "Tidak Diketahui": "Tidak diketahui",
      },
      why: {
        B0: "Kombinasi ciri tidak cocok dengan aturan mana pun.",
        B1: "Ada kecacatan (sirip merah / moncong putih) → tidak sehat. CF = 0,9 × keyakinan kecacatan.",
        B2: "Kulit buram → tidak sehat. CF = 0,8 × keyakinan warna kulit.",
        B3: "Kepala gemuk, kulit mengkilap, tanpa cacat → sehat. CF = 0,85 × keyakinan terendah.",
        B4: "Kepala runcing, lincah, kulit mengkilap, tanpa cacat → sehat. CF = 0,9 × keyakinan terendah.",
        B5: "Kepala runcing tetapi lambat → tidak sehat. CF = 0,75 × keyakinan terendah.",
        K0: "Nilai pH tidak dikenali.",
        K1: "pH ekstrem, suhu ideal (27–30 °C) → cukup baik. CF 0,9.",
        K2: "pH ekstrem, suhu di luar 27–30 °C → buruk. CF 0,9.",
        K3: "pH netral, suhu ideal (27–30 °C) → baik. CF 1,0.",
        K4: "pH netral, suhu di luar 27–30 °C → cukup baik. CF 0,8.",
        H0: "Kombinasi tidak dikenali oleh basis aturan.",
        H1: "Bibit sehat + kolam baik → sangat baik.",
        H2: "Bibit sehat + kolam cukup baik + pakan pelet → sangat baik.",
        H3: "Bibit sehat + kolam cukup baik + pakan selain pelet → baik.",
        H4: "Bibit sehat + kolam buruk → baik.",
        H5: "Bibit tidak sehat + kolam baik + pakan pelet → netral.",
        H6: "Bibit tidak sehat + kolam baik + pakan selain pelet → tidak baik.",
        H7: "Bibit tidak sehat + kolam cukup baik + pelet/telur → tidak baik.",
        H8: "Bibit tidak sehat + kolam cukup baik + usus/cacing → sangat tidak baik.",
        H9: "Bibit tidak sehat + kolam buruk → sangat tidak baik.",
      },
      foot: "Proyek kelompok mata kuliah Sistem Pakar. Aturan disusun dari wawancara dengan pembudidaya ikan. Ini adalah port web dari program Python CLI aslinya (kode ada di repositori).",
      repo: "Lihat kode di GitHub",
    },
    en: {
      eyebrow: "Expert System · Certainty Factor",
      title: "Fish Seed Health Expert System",
      sub: "Assess seed health, pond condition and feed type, then get a growth prediction with its certainty level.",
      gSeed: "Seed", gPond: "Pond", gFeed: "Feed",
      head: "Head shape", agility: "Agility", skin: "Skin color", defect: "Defect",
      ph: "Water pH", temp: "Water temperature (°C)", tempHint: "0–50 °C", feed: "Feed type",
      o: {
        head: ["Pointed", "Plump"], agility: ["Agile", "Sluggish"], skin: ["Glossy", "Dull"],
        defect: ["Red fin", "White snout", "None"],
        ph: ["High", "Neutral", "Low"], feed: ["Pellet", "Egg", "Intestine", "Worm"],
      },
      conf: "Confidence", c: ["Sure", "Unsure", "Very unsure"],
      analyze: "Analyze", reset: "Reset", exHealthy: "Example: healthy seed", exUnhealthy: "Example: unhealthy seed",
      errMissing: "Please complete every choice and a temperature (0–50 °C) first.",
      emptyT: "No result yet", emptyB: "Fill in the form and press Analyze, or try one of the examples.",
      rSeed: "Seed condition", rPond: "Pond condition", rFinal: "Growth recommendation",
      certainty: "Certainty", rule: "Rule",
      st: {
        "Sehat": "Healthy", "Tidak Sehat": "Unhealthy", "Tidak Valid": "Invalid", "Cukup Baik": "Fair",
        "Baik": "Good", "Buruk": "Poor", "Sangat Baik": "Very good", "Netral": "Neutral", "Tidak Baik": "Bad",
        "Sangat Tidak Baik": "Very bad", "Tidak Diketahui": "Unknown",
      },
      why: {
        B0: "This combination of traits matches no rule.",
        B1: "A defect (red fin / white snout) → unhealthy. CF = 0.9 × defect confidence.",
        B2: "Dull skin → unhealthy. CF = 0.8 × skin confidence.",
        B3: "Plump head, glossy skin, no defect → healthy. CF = 0.85 × lowest confidence.",
        B4: "Pointed head, agile, glossy skin, no defect → healthy. CF = 0.9 × lowest confidence.",
        B5: "Pointed head but sluggish → unhealthy. CF = 0.75 × lowest confidence.",
        K0: "Unrecognized pH value.",
        K1: "Extreme pH, ideal temperature (27–30 °C) → fair. CF 0.9.",
        K2: "Extreme pH, temperature outside 27–30 °C → poor. CF 0.9.",
        K3: "Neutral pH, ideal temperature (27–30 °C) → good. CF 1.0.",
        K4: "Neutral pH, temperature outside 27–30 °C → fair. CF 0.8.",
        H0: "The rule base does not recognize this combination.",
        H1: "Healthy seed + good pond → very good.",
        H2: "Healthy seed + fair pond + pellet feed → very good.",
        H3: "Healthy seed + fair pond + non-pellet feed → good.",
        H4: "Healthy seed + poor pond → good.",
        H5: "Unhealthy seed + good pond + pellet feed → neutral.",
        H6: "Unhealthy seed + good pond + non-pellet feed → bad.",
        H7: "Unhealthy seed + fair pond + pellet/egg → bad.",
        H8: "Unhealthy seed + fair pond + intestine/worm → very bad.",
        H9: "Unhealthy seed + poor pond → very bad.",
      },
      foot: "Group project for an Expert Systems course. Rules were built from an interview with a fish farmer. This is a web port of the original Python CLI program (code is in the repository).",
      repo: "View the code on GitHub",
    },
  };

  const TIER = {
    "Sangat Baik": "good", "Baik": "good", "Sehat": "good",
    "Cukup Baik": "ok", "Netral": "ok",
    "Tidak Baik": "bad", "Sangat Tidak Baik": "bad", "Tidak Sehat": "bad", "Buruk": "bad",
    "Tidak Valid": "none", "Tidak Diketahui": "none",
  };
  const ICON = { good: "✓", ok: "~", bad: "✕", none: "?" };
  const CF = [1.0, 0.8, 0.5];

  const ATTRS = [
    { key: "head", group: "seed", n: 2, conf: true },
    { key: "agility", group: "seed", n: 2, conf: true },
    { key: "skin", group: "seed", n: 2, conf: true },
    { key: "defect", group: "seed", n: 3, conf: true },
    { key: "ph", group: "pond", n: 3, conf: false },
    { key: "feed", group: "feed", n: 4, conf: false },
  ];

  const $ = (s, r) => (r || document).querySelector(s);
  let lang = (navigator.language || "en").toLowerCase().startsWith("id") ? "id" : "en";
  try { const s = localStorage.getItem("lang"); if (s === "id" || s === "en") lang = s; } catch (e) {}

  const form = $("#form");
  const out = $("#results");

  function buildForm() {
    const t = T[lang];
    const groups = { seed: "", pond: "", feed: "" };
    ATTRS.forEach((a) => {
      let pills = "";
      for (let i = 1; i <= a.n; i++) {
        pills += `<label class="pill"><input type="radio" name="${a.key}" value="${i}"><span>${t.o[a.key][i - 1]}</span></label>`;
      }
      let conf = "";
      if (a.conf) {
        conf = `<div class="conf"><span class="cap">${t.conf}</span><div class="seg" role="radiogroup" aria-label="${t.conf}: ${t[a.key]}">`;
        for (let i = 0; i < 3; i++) {
          conf += `<label><input type="radio" name="cf_${a.key}" value="${i}"${i === 0 ? " checked" : ""}><span>${t.c[i]}</span></label>`;
        }
        conf += "</div></div>";
      }
      groups[a.group] += `<fieldset><legend>${t[a.key]}</legend><div class="pills">${pills}</div>${conf}</fieldset>`;
    });
    const tempField = `<fieldset><legend><label for="temp">${t.temp}</label></legend><input class="num" id="temp" name="temp" type="number" inputmode="decimal" min="0" max="50" step="0.1" placeholder="28"><span class="hint">${t.tempHint}</span></fieldset>`;
    form.innerHTML =
      `<section class="group"><h2>${t.gSeed}</h2>${groups.seed}</section>` +
      `<section class="group"><h2>${t.gPond}</h2>${groups.pond}${tempField}</section>` +
      `<section class="group"><h2>${t.gFeed}</h2>${groups.feed}</section>` +
      `<div class="actions"><button class="btn primary" type="submit">${t.analyze}</button>` +
      `<button class="btn" type="reset" id="reset">${t.reset}</button>` +
      `<div class="examples"><button class="btn ghost" type="button" data-ex="healthy">${t.exHealthy}</button>` +
      `<button class="btn ghost" type="button" data-ex="unhealthy">${t.exUnhealthy}</button></div></div>` +
      `<p class="error" id="err" role="alert"></p>`;
  }

  function applyStatic() {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    $("#eyebrow").textContent = t.eyebrow;
    $("#title").textContent = t.title;
    $("#sub").textContent = t.sub;
    $("#foot").textContent = t.foot + " ";
    const a = document.createElement("a");
    a.href = "https://github.com/raffyandriawan/fish-seed-expert-system";
    a.textContent = t.repo;
    $("#foot").appendChild(a);
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }

  function read() {
    const v = {};
    for (const a of ATTRS) {
      const el = form.querySelector(`input[name="${a.key}"]:checked`);
      if (!el) return null;
      v[a.key] = Number(el.value);
      if (a.conf) {
        const c = form.querySelector(`input[name="cf_${a.key}"]:checked`);
        v["cf" + a.key[0].toUpperCase() + a.key.slice(1)] = CF[Number(c.value)];
      }
    }
    const raw = form.temp.value.trim().replace(",", ".");
    const temp = Number(raw);
    if (raw === "" || !isFinite(temp) || temp < 0 || temp > 50) return null;
    v.temp = temp;
    return v;
  }

  function pct(x) { return (Math.round(x * 1000) / 10).toFixed(1) + "%"; }

  function card(title, r, hero) {
    const t = T[lang];
    const tier = TIER[r.status] || "none";
    return `<article class="card res${hero ? " hero" : ""}"><h3>${title}</h3>` +
      `<span class="badge ${tier}"><span aria-hidden="true">${ICON[tier]}</span>${t.st[r.status]}</span>` +
      `<div class="meter"><span>${t.certainty}</span><div class="bar"><i style="width:${Math.round(r.cf * 100)}%"></i></div><b>${pct(r.cf)}</b></div>` +
      `<p class="why"><b>${t.rule} ${r.rule}.</b> ${t.why[r.rule]}</p></article>`;
  }

  let last = null;
  function render() {
    const t = T[lang];
    if (!last) {
      out.innerHTML = `<div class="card empty"><strong>${t.emptyT}</strong>${t.emptyB}</div>`;
      return;
    }
    out.innerHTML = card(t.rFinal, last.result, true) + card(t.rSeed, last.seed) + card(t.rPond, last.pond);
  }

  function setValues(v) {
    const set = (name, val) => { const el = form.querySelector(`input[name="${name}"][value="${val}"]`); if (el) el.checked = true; };
    ["head", "agility", "skin", "defect", "ph", "feed"].forEach((k) => set(k, v[k]));
    ["head", "agility", "skin", "defect"].forEach((k) => set("cf_" + k, v["c_" + k] || 0));
    form.temp.value = v.temp;
  }

  const EXAMPLES = {
    healthy: { head: 2, agility: 1, skin: 1, defect: 3, ph: 2, feed: 1, temp: 28 },
    unhealthy: { head: 1, agility: 2, skin: 1, defect: 3, ph: 1, feed: 3, temp: 31, c_head: 1 },
  };

  function analyze() {
    const err = $("#err");
    const v = read();
    if (!v) { err.textContent = T[lang].errMissing; return; }
    err.textContent = "";
    last = window.Expert.consult(v);
    render();
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); analyze(); });
  form.addEventListener("reset", () => { last = null; setTimeout(() => { const e = $("#err"); if (e) e.textContent = ""; render(); }, 0); });
  form.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ex]");
    if (!b) return;
    setValues(EXAMPLES[b.dataset.ex]);
    analyze();
  });

  document.querySelectorAll(".lang button").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      const snap = read();
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      const hadTemp = form.temp ? form.temp.value : "";
      buildForm();
      applyStatic();
      if (snap) {
        // restore selections and confidence after the form is rebuilt
        const raw = {};
        ["head", "agility", "skin", "defect"].forEach((k) => {
          const cf = snap["cf" + k[0].toUpperCase() + k.slice(1)];
          raw["c_" + k] = CF.indexOf(cf);
        });
        setValues(Object.assign({}, snap, raw));
      } else if (hadTemp) {
        form.temp.value = hadTemp;
      }
      render();
    })
  );

  buildForm();
  applyStatic();
  render();
})();
