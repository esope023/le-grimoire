/* Le Grimoire — sons créés par l'app (Web Audio) : aucun fichier, aucun droit d'auteur */
(function () {
  "use strict";

  let ctx = null, master = null, sfx = null, music = null, timer = null, step = 0, next = 0;

  function ac() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
      master = ctx.createGain(); master.gain.value = 0.35; master.connect(ctx.destination);
      sfx = ctx.createGain(); sfx.gain.value = 1; sfx.connect(master);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function note(f, t, d, type, g, out) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), a = c.createGain();
    o.type = type || "sine"; o.frequency.value = f;
    a.gain.setValueAtTime(0.0001, t);
    a.gain.exponentialRampToValueAtTime(g || 0.3, t + 0.012);
    a.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(a); a.connect(out || sfx); o.start(t); o.stop(t + d + 0.05);
  }
  function bell(f, t, d, g, out) { note(f, t, d, "sine", g, out); note(f * 2.01, t, d * 0.5, "sine", (g || 0.3) * 0.25, out); }
  function pad(f, t, d, g) {
    const c = ac(), o = c.createOscillator(), a = c.createGain();
    o.type = "triangle"; o.frequency.value = f;
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(g, t + d * 0.4);
    a.gain.linearRampToValueAtTime(0.0001, t + d);
    o.connect(a); a.connect(music); o.start(t); o.stop(t + d + 0.05);
  }
  function bar() {
    const c = ac(), t = Math.max(c.currentTime, next || 0), L = 3.2;
    const chords = [[146.8, 174.6, 220], [116.5, 146.8, 174.6], [130.8, 164.8, 196], [110, 138.6, 164.8]];
    chords[step % 4].forEach((f) => pad(f, t, L + 0.4, 0.05));
    const scale = [587, 659, 698, 880, 988, 1175, 1319];
    for (let i = 0; i < 6; i++) {
      if (Math.random() < 0.75) bell(scale[Math.floor(Math.random() * scale.length)], t + i * (L / 6), 1.6, 0.09, music);
    }
    step++; next = t + L;
  }

  const bruitages = () => window.Progression.reglage("bruitages");
  const maintenant = () => { const c = ac(); return c ? c.currentTime : null; };

  const Sons = {
    debloquer() { ac(); }, // à appeler au premier toucher (règle des navigateurs)
    clic() { if (!bruitages()) return; const t = maintenant(); if (t === null) return; note(1568, t, 0.07, "triangle", 0.18); note(2349, t + 0.015, 0.05, "sine", 0.08); },
    juste() { if (!bruitages()) return; const t = maintenant(); if (t === null) return; [1047, 1319, 1568].forEach((f, i) => bell(f, t + i * 0.09, 0.6, 0.25)); },
    encore() { if (!bruitages()) return; const t = maintenant(); if (t === null) return; bell(659, t, 0.35, 0.18); bell(587, t + 0.18, 0.5, 0.16); },
    etoile() { if (!bruitages()) return; const t = maintenant(); if (t === null) return; [2093, 2637, 3136, 2349, 3520, 4186].forEach((f, i) => bell(f, t + i * 0.05, 0.35, 0.1)); },
    tresor() { if (!bruitages()) return; const t = maintenant(); if (t === null) return; [523, 659, 784, 988, 1319, 1568, 1976].forEach((f, i) => bell(f, t + i * 0.08, 1.2, 0.18)); note(261.6, t, 1.6, "triangle", 0.12); },
    musiqueEnCours() { return !!music; },
    demarrerMusique() {
      if (music || !window.Progression.reglage("musique")) return;
      const c = ac(); if (!c) return;
      music = c.createGain(); music.gain.value = 0.6; music.connect(master);
      step = 0; next = 0; bar(); bar();
      timer = setInterval(() => { if (music && next - ctx.currentTime < 3.5) bar(); }, 400);
    },
    arreterMusique() {
      clearInterval(timer); timer = null;
      if (music) {
        const m = music, t = ctx.currentTime;
        m.gain.setValueAtTime(m.gain.value, t); m.gain.linearRampToValueAtTime(0.0001, t + 0.8);
        setTimeout(() => m.disconnect(), 1200); music = null;
      }
    }
  };

  // Couper la musique quand l'app passe en arrière-plan.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { Sons.arreterMusique(); if (ctx) ctx.suspend(); }
    else if (ctx) { ctx.resume(); Sons.demarrerMusique(); }
  });

  window.Sons = Sons;
})();
