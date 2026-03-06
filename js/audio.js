// ─── Web Audio API wrapper ────────────────────────────────────────────────────
let _ac;
function getAC() {
  if (!_ac) _ac = new (window.AudioContext || window.webkitAudioContext)();
  return _ac;
}

function beep(freq, dur, type = 'square', vol = 0.22, freqEnd = null) {
  try {
    const ac = getAC();
    const o  = ac.createOscillator();
    const g  = ac.createGain();
    o.connect(g);
    g.connect(ac.destination);
    o.type = type;
    o.frequency.setValueAtTime(freq, ac.currentTime);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, ac.currentTime + dur);
    g.gain.setValueAtTime(vol, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    o.start();
    o.stop(ac.currentTime + dur);
  } catch (e) {}
}

// ─── Named sound effects ──────────────────────────────────────────────────────
const snd = {
  jump:  () => { beep(300, 0.07); setTimeout(() => beep(520, 0.1), 55); },
  coin:  () => { beep(800, 0.04); setTimeout(() => beep(1300, 0.1), 45); },
  stomp: () => { beep(200, 0.09, 'square', 0.3, 80); },
  die:   () => [380, 320, 270, 220, 175, 140].forEach((f, i) => setTimeout(() => beep(f, 0.08), i * 65)),
  win:   () => [523, 659, 784, 1047, 1318].forEach((f, i) => setTimeout(() => beep(f, 0.18), i * 115)),
};
