// oscParams.js
export const MAX_LINES = 6;
export const waveTypes = ['sin', 'triangle', 'square', 'saw', 'noise', 'glitch'];

export let globalParams = {
  lineCount: 3,
  bgColor: "#ededde",
  autoFit: true,
};

export let oscLines = [];

export function defaultOscParams(idx) {
  return {
    show: true,
    color: ['#b600a0', '#e5e52b', '#f90856', '#176b7a', '#e67114', '#b02123'][idx % 6],
    x: 0.5,
    y: (idx + 1) / (globalParams.lineCount + 1),
    vertical: false,
    thickness: 4,
    length: 0.97,
    segmentCount: 12,
    glitch: 0.23,
    chaos: 0.43,
    morphSpeed: 0.13,
    morphMode: "smooth",
    globalWave: 'sin',
    morphTargetWave: 'triangle',
    morphBlend: 0.19,
    randomizeChaos: true,
    randomizeWave: true,
    randomizeGlitch: true,
    randomizeMorph: false,
    randomize: false,
    _waveSegments: [],
    _morphTarget: [],
    _lastMorphTime: 0,
  };
}

export function syncAllOsc() {
  for (let i = 0; i < globalParams.lineCount; i++) {
    if (!oscLines[i]) oscLines[i] = defaultOscParams(i);
    let p = oscLines[i];
    let seg = p.segmentCount || 12;

    if (!p._waveSegments) p._waveSegments = [];
    if (!p._morphTarget) p._morphTarget = [];

    for (let s = 0; s < seg; s++) {
      if (!p._waveSegments[s]) p._waveSegments[s] = p.globalWave;
      if (!p._morphTarget[s]) p._morphTarget[s] = p.globalWave;
    }

    p._waveSegments.length = p._morphTarget.length = seg;
  }

  oscLines.length = globalParams.lineCount;
}
