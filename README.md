# Matador Map Challenge — COMP 484 Project 4

A five-question CSUN campus location quiz built with HTML, CSS, JavaScript, and the Google Maps JavaScript API.

## Features
- Five randomized campus locations: Jacaranda Hall (E5), Nordhoff Hall (C1), The Soraya (E1), University Student Union (F4), and instructor-assigned Physical Plant Mgmt./Corp. Yard (C6).
- Double-click map guessing.
- Correct answer: green rectangle and positive sound.
- Incorrect answer: red rectangle and lower-pitched sound.
- A Google Maps InfoWindow displays a short fact about the revealed building.
- Final score, correct/incorrect counts, timer, and best score/time saved in `localStorage`.
- Map panning, zooming, and double-click zoom disabled.
- Responsive layout.

## Requirement-specific implementation

### 1. Checking whether an answer is correct
In `script.js`, `handleMapDoubleClick()` converts the current building's four edges into a Google Maps `LatLngBounds` object:

```js
const answerBounds = new google.maps.LatLngBounds(
  new google.maps.LatLng(target.bounds.south, target.bounds.west),
  new google.maps.LatLng(target.bounds.north, target.bounds.east)
);
const isCorrect = answerBounds.contains(event.latLng);
```

`contains()` returns true when the user's clicked `LatLng` is inside the rectangle.

### 2. Sound and extra feedback
- `rightSound` and `wrongSound` are `Audio` objects using embedded WAV data, so no extra audio files are needed.
- `playAnswerSound()` resets playback and plays the appropriate sound.
- `drawAnswerRectangle()` opens a Google Maps `InfoWindow` with a short fact and campus grid reference for the building.

## Setup

1. Open `index.html`.
2. Replace `YOUR_GOOGLE_MAPS_DEMO_KEY` with your own Google Maps Demo Key.
3. Ensure the Maps JavaScript API is enabled for the key.
4. Open the folder in VS Code and run `index.html` with Live Server.

## Important: calibrate the building rectangles before submission

The latitude/longitude boundaries in `script.js` are starter estimates based on the Fall 2025 CSUN campus map and relative building positions. Grid squares are not exact building footprints. Test each rectangle on the live Google map and adjust its `north`, `south`, `east`, and `west` values to fit the actual building. Use Google Maps/Earth coordinates for the building footprint corners when refining.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Ensure the API key's website restrictions allow your GitHub Pages domain.
6. Open the published URL in Chrome and test all five questions.

## Requirement checklist
- [x] Five locations (four chosen and one assigned)
- [x] Double-click guessing
- [x] Correct/incorrect answer detection with `LatLngBounds.contains()`
- [x] Correct/incorrect green/red rectangle feedback
- [x] Final score after five locations
- [x] Map panning and zooming disabled
- [x] Audio feedback for right and wrong answers
- [x] InfoWindow building facts
- [x] Timer and saved best score/time
- [x] Separate, commented HTML/CSS/JavaScript files
