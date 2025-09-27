// guiSetup.js
import { globalParams, oscLines, syncAllOsc, waveTypes } from './oscParams.js';
import { fileInput } from './audioHandler.js';

export let gui;

export function setupGUI() {
  if (gui) gui.destroy();
  gui = new dat.GUI({ width: 360, closed: false });

  gui.add(globalParams, "lineCount", 1, 6, 1).name("Line Count").onChange(() => {
    syncAllOsc();
    setupGUI();
    redraw();
  });

  gui.addColor(globalParams, "bgColor").name("Background").onChange(() => redraw());
  gui.add(globalParams, "autoFit").name("Auto-fit Lines").onChange(() => redraw());

  for (let i = 0; i < globalParams.lineCount; i++) {
    const p = oscLines[i];
    const folder = gui.addFolder("Line #" + (i + 1));

    folder.add(p, "show").name("Show");
    folder.addColor(p, "color").name("Color").onChange(() => redraw());
    folder.add(p, "thickness", 1, 24, 1).name("Thickness").onChange(() => redraw());
    folder.add(p, "segmentCount", 1, 24, 1).name("Segments").onChange(() => {
      syncAllOsc();
      redraw();
    });
    folder.add(p, "vertical").name("Vertical").onChange(() => redraw());
    folder.add(p, "length", 0.2, 1.0, 0.01).name("Line Length").onChange(() => {
      globalParams.autoFit = false;
      redraw();
    });
    folder.add(p, "x", 0, 1, 0.01).name("Center X").onChange(() => {
      globalParams.autoFit = false;
      redraw();
    });
    folder.add(p, "y", 0, 1, 0.01).name("Center Y").onChange(() => {
      globalParams.autoFit = false;
      redraw();
    });

    folder.add(p, "glitch", 0, 1, 0.01).name("Glitch");
    folder.add(p, "chaos", 0, 1, 0.01).name("Chaos");
    folder.add(p, "morphSpeed", 0.01, 0.5, 0.01).name("Morph Speed");
    folder.add(p, "morphMode", ["smooth", "instant"]).name("Morph Mode");
    folder.add(p, "globalWave", waveTypes).name("Waveform");
    folder.add(p, "morphTargetWave", waveTypes).name("Morph To");
    folder.add(p, "morphBlend", 0, 1, 0.01).name("Morph Amount");

    folder.add(p, "randomizeChaos").name("Rnd:Chaos");
    folder.add(p, "randomizeWave").name("Rnd:WaveSegs");
    folder.add(p, "randomizeGlitch").name("Rnd:Glitch");
    folder.add(p, "randomizeMorph").name("Rnd:Morph");
    folder.add(p, "randomize").name("Randomize This Line");

    folder.close();
  }

  gui.add({ audioUpload: () => fileInput.elt.click() }, 'audioUpload').name("Upload Audio");
}
