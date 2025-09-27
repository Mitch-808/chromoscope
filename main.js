// main.js
import { globalParams, oscLines, syncAllOsc } from './oscParams.js';
import { setupAudio, audioActive, amplitude, fft } from './audioHandler.js';
import { drawOscLine } from './oscilloscope.js';
import { setupGUI } from './guiSetup.js';

function handleFile(file) {
  import('./audioHandler.js').then(({ startAudioLoop }) => {
    if (file.type === 'audio') startAudioLoop(file);
  });
}

// Resumes AudioContext on user interaction (fix for autoplay blocking)
function userStartAudio() {
  userStartAudio(); // p5.js helper
  loop();
}
window.mousePressed = userStartAudio;
window.touchStarted = userStartAudio;

export function setup() {
  createCanvas(windowWidth, windowHeight);
  setupAudio(handleFile);
  syncAllOsc();
  setupGUI();
  noLoop(); // will be started on user interaction
}

export function draw() {
  background(globalParams.bgColor);
  if (audioActive) {
    const level = amplitude.getLevel();
    const spectrum = fft.analyze();
    for (let i = 0; i < oscLines.length; i++) {
      if (oscLines[i].show) drawOscLine(oscLines[i], i, level, spectrum);
    }
  }
}

export function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  redraw();
}

export function keyPressed() {
  import('./guiSetup.js').then(({ gui }) => {
    if (key === 'h' || key === 'H') {
      if (gui.closed) gui.open();
      else gui.close();
    }
  });
}

window.setup = setup;
window.draw = draw;
window.windowResized = windowResized;
window.keyPressed = keyPressed;
