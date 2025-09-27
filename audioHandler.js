// audioHandler.js
export let fft;
export let amplitude;
export let audioFile;
export let audioActive = false;
export let fileInput;

export function setupAudio(handleFileCallback) {
  fft = new p5.FFT(0.91, 1024);
  amplitude = new p5.Amplitude();
  fileInput = createFileInput(handleFileCallback);
  fileInput.hide();
}

export function startAudioLoop(file) {
  if (audioFile && audioFile.isPlaying()) audioFile.stop();
  audioFile = loadSound(file.data, () => {
    audioFile.loop();
    fft.setInput(audioFile);
    amplitude.setInput(audioFile);
    audioActive = true;
    loop();
  }, () => alert("Audio couldn't be loaded."));
}

export function getLevel() {
  return amplitude.getLevel();
}

export function getSpectrum() {
  return fft.analyze();
}
