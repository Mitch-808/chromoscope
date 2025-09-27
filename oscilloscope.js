// oscilloscope.js
import { waveTypes } from './oscParams.js';
import { getLevel, getSpectrum } from './audioHandler.js';

export function morphLine(t, type, amp, x) {
  switch (type) {
    case "sin": return sin(t) * amp;
    case "triangle": return (2 / PI) * Math.asin(Math.sin(t)) * amp;
    case "square": return (sin(t) > 0 ? 1 : -1) * amp;
    case "saw": return (2 * ((t / (2 * PI)) % 1) - 1) * amp;
    case "noise": return (noise(x * 0.01 + t * 0.1, t * 0.5) - 0.5) * 2 * amp;
    case "glitch": return random(-1, 1) * amp * 0.9;
    default: return sin(t) * amp;
  }
}

export function drawOscLine(p, idx, level, spectrum) {
  const segs = p.segmentCount;
  const segLen = (p.vertical ? height : width) * p.length / segs;

  if (p.randomize && (frameCount - p._lastMorphTime > 60)) {
    p._lastMorphTime = frameCount;
    if (p.randomizeChaos) p.chaos = random(0.02, 1);
    if (p.randomizeGlitch) p.glitch = random(0.01, 1);
    if (p.randomizeWave) {
      for (let s = 0; s < segs; s++) {
        p._morphTarget[s] = random(waveTypes);
      }
    }
    if (p.randomizeMorph) p.morphMode = random(["smooth", "instant"]);
  }

  for (let s = 0; s < segs; s++) {
    const cur = p._waveSegments[s] || p.globalWave;
    const tgt = p._morphTarget[s] || p.morphTargetWave;
    if (p.morphMode === "smooth" && cur !== tgt) {
      if (random() < p.morphSpeed) p._waveSegments[s] = tgt;
    } else if (p.morphMode === "instant") {
      p._waveSegments[s] = tgt;
    }
  }

  const cx = p.x * width;
  const cy = p.y * height;
  push();
  stroke(p.color);
  strokeWeight(p.thickness);
  noFill();
  beginShape();

  const tBase = frameCount * 0.012 + level * 8 + idx * 60;

  for (let step = 0; step < (p.vertical ? height : width) * p.length; step++) {
    const x = p.vertical ? cx : (cx - (p.length * width) / 2 + step);
    const y = p.vertical ? (cy - (p.length * height) / 2 + step) : cy;
    const segIdx = constrain(floor(step / segLen), 0, segs - 1);
    const waveA = p._waveSegments[segIdx] || p.globalWave;
    const waveB = p.morphTargetWave;
    const blend = p.morphBlend;

    const fftIdx = int(map(segIdx, 0, segs - 1, 0, spectrum.length - 1));
    const freq = map(spectrum[fftIdx] || 0, 0, 255, 0.51, 5.5);

    const ampVal = map(level, 0, 0.3, 8, (p.vertical ? width : height) * 0.23, true);

    const gval = random(-1, 1) * ampVal * 0.34 * p.glitch * pow(level + 0.05, 1.13);

    const t = tBase + step * freq * 0.011 + segIdx * PI / 6;

    const ya = morphLine(t, waveA, ampVal, step);
    const yb = morphLine(t, waveB, ampVal, step);

    const out = lerp(ya, yb, blend) + (p.glitch > 0 ? gval : 0);

    if (!p.vertical) vertex(x, y + out);
    else vertex(x + out, y);
  }
  endShape();
  pop();
}
