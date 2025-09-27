# Chromoscope

Chromoscope is a dynamic visualizer inspired by an animated oscilloscope background from a Pan Sonic concert, merged with Rothko’s minimalist aesthetic. The visualizer responds to audio input and generates animated graphics featuring up to six oscilloscopes simultaneously, with highly customizable settings. Users can personalize the background and waveform colors, adjust wave positions across the canvas, and modify wave thickness and structure.  
The control panel design draws inspiration from [jcponce’s p5.js app](https://editor.p5js.org/jcponce/sketches/3NYza5-Ou).

## Features

- Create animations using 1 to 6 oscilloscopes.  
- Customize background color and individual oscilloscope colors.  
- Adjust the position and spread of waveforms across the entire background.  
- Modify waveform thickness and structural details.  
- Intuitive control panel for interactive and immersive audiovisual effects.

## Terminology

The waveform displayed within an oscilloscope is generally referred to as the "signal trace" or simply the "trace wave."

## Getting Started

1. Clone this repository:  

git clone https://github.com/Mitch-808/chromoscope.git

2. Open `index.html` in a modern web browser.  
3. Use the control panel to explore and adjust settings for your unique visual compositions.

## File Overview

- `index.html`: The main web page loading all scripts.  
- `main.js`: Initializes and manages the core animation loop and UI integration.  
- `oscilloscopes.js`: Handles the visual representation and animation of individual oscilloscopes.  
- `gui.js`: Implements the control panel and user interface.  
- `audio.js`: Manages audio input and signal processing.  
- `text.js`: Controls textual elements and labeling.  
- `test.js`: Contains utility tests and helpers for development.

## Requirements

- A modern web browser with support for HTML5 Canvas and Web Audio API.  
- No external dependencies required; all scripts are vanilla JavaScript.

## Development

For local development, consider using a simple HTTP server such as:  

npm install -g http-server
http-server .