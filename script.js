/*
 * Matador Map Challenge - COMP 484 Project 4
 *
 * Core mechanics requirement:
 * Each click is checked with Google Maps LatLngBounds.contains().
 *
 * Extra feedback requirement:
 * HTMLAudioElement sounds play for right/wrong answers, and a Google Maps
 * InfoWindow shows a short fact when the correct building area is revealed.
 *
 * NOTE: Coordinates are starter estimates based on the Fall 2025 CSUN map.
 * Verify and refine all building rectangles against the live map before
 * submitting. The campus map grid references are not exact building footprints.
 */

const CAMPUS_CENTER = { lat: 34.2395, lng: -118.5290 };

const LOCATIONS = [
  {
    id: "jacaranda",
    name: "Jacaranda Hall",
    grid: "E5",
    fact: "Jacaranda Hall is one of CSUN's academic classroom and instructional buildings.",
    bounds: { north: 34.24005, south: 34.23955, east: -118.52545, west: -118.52615 }
  },
  {
    id: "nordhoff",
    name: "Nordhoff Hall",
    grid: "C1",
    fact: "Nordhoff Hall is located along the southern part of the CSUN campus near Nordhoff Street.",
    bounds: { north: 34.23615, south: 34.23565, east: -118.53045, west: -118.53120 }
  },
  {
    id: "soraya",
    name: "The Soraya",
    grid: "E1",
    fact: "The Soraya is CSUN's performing arts center, formally the Younes and Soraya Nazarian Center for the Performing Arts.",
    bounds: { north: 34.23610, south: 34.23555, east: -118.52595, west: -118.52675 }
  },
  {
    id: "usu",
    name: "University Student Union (USU)",
    grid: "F4",
    fact: "The University Student Union is a major student gathering and activity hub on campus.",
    bounds: { north: 34.23915, south: 34.23855, east: -118.52375, west: -118.52455 }
  },
  {
    id: "physical-plant",
    name: "Physical Plant Mgmt./Corp. Yard",
    grid: "C6",
    fact: "Physical Plant Management and the Corporation Yard are identified in grid square C6 on the Fall 2025 campus map.",
    bounds: { north: 34.24125, south: 34.24065, east: -118.53045, west: -118.53135 }
  }
];

// Embedded WAV tones. The Audio objects are created from data URLs, so no
// separate sound files or third-party audio library are needed.
const RIGHT_SOUND_DATA = "data:audio/wav;base64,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";
const WRONG_SOUND_DATA = "data:audio/wav;base64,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";
const rightSound = new Audio(RIGHT_SOUND_DATA);
const wrongSound = new Audio(WRONG_SOUND_DATA);
rightSound.volume = 0.45;
wrongSound.volume = 0.40;

let map;
let infoWindow;
let answerRectangles = [];
let questionOrder = [];
let currentQuestion = 0;
let correct = 0;
let incorrect = 0;
let hasAnswered = false;
let quizStarted = false;
let startTime = 0;
let timerInterval = null;
const el = {};

document.addEventListener("DOMContentLoaded", () => {
  el.questionCount = document.getElementById("question-count");
  el.questionName = document.getElementById("question-name");
  el.questionHint = document.getElementById("question-hint");
  el.feedback = document.getElementById("feedback");
  el.correct = document.getElementById("correct-count");
  el.incorrect = document.getElementById("incorrect-count");
  el.timer = document.getElementById("timer");
  el.progress = document.getElementById("progress-fill");
  el.start = document.getElementById("start-button");
  el.next = document.getElementById("next-button");
  el.restart = document.getElementById("restart-button");
  el.modal = document.getElementById("results-modal");

  el.start.addEventListener("click", startQuiz);
  el.next.addEventListener("click", advanceQuestion);
  el.restart.addEventListener("click", resetQuiz);
  document.getElementById("modal-restart").addEventListener("click", resetQuiz);
});

window.initMap = function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: CAMPUS_CENTER,
    zoom: 16,
    minZoom: 16,
    maxZoom: 16,
    disableDefaultUI: true,
    gestureHandling: "none",
    draggable: false,
    scrollwheel: false,
    disableDoubleClickZoom: true,
    keyboardShortcuts: false,
    clickableIcons: false,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
    zoomControl: false,
    styles: [
      { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
      { featureType: "transit", elementType: "labels", stylers: [{ visibility: "off" }] }
    ]
  });

  infoWindow = new google.maps.InfoWindow();
  map.addListener("dblclick", handleMapDoubleClick);
};

window.gm_authFailure = function gm_authFailure() {
  document.getElementById("map-error").hidden = false;
};

function startQuiz() {
  if (!map) {
    showFeedback("The map is still loading. Please wait a moment and try again.", "error");
    return;
  }

  clearMapRectangles();
  infoWindow.close();
  questionOrder = shuffle([...LOCATIONS]);
  currentQuestion = 0;
  correct = 0;
  incorrect = 0;
  hasAnswered = false;
  quizStarted = true;
  startTime = Date.now();

  el.start.hidden = true;
  el.restart.hidden = true;
  el.next.hidden = true;
  el.modal.hidden = true;
  updateStats();
  updateQuestion();
  showFeedback("Find the building and double-click inside its area on the map.", "neutral");
  startTimer();
}

function handleMapDoubleClick(event) {
  if (!quizStarted || hasAnswered) return;

  const target = questionOrder[currentQuestion];

  // Convert the target's numeric edges into a Google Maps LatLngBounds object.
  const answerBounds = new google.maps.LatLngBounds(
    new google.maps.LatLng(target.bounds.south, target.bounds.west),
    new google.maps.LatLng(target.bounds.north, target.bounds.east)
  );

  // Core game mechanic: true only when the clicked LatLng is inside the bounds.
  const isCorrect = answerBounds.contains(event.latLng);
  hasAnswered = true;

  if (isCorrect) {
    correct += 1;
    playAnswerSound(rightSound);
    showFeedback(`Correct! You found ${target.name}.`, "success");
    drawAnswerRectangle(target, "#198754");
  } else {
    incorrect += 1;
    playAnswerSound(wrongSound);
    showFeedback(`Not quite! The correct area for ${target.name} is outlined in red.`, "error");
    drawAnswerRectangle(target, "#d6384c");
  }

  updateStats();
  el.next.hidden = false;
  el.next.textContent = currentQuestion === questionOrder.length - 1
    ? "See my results"
    : "Next location";
}

function playAnswerSound(audioElement) {
  // Reset playback so the sound can be heard on every answer.
  audioElement.currentTime = 0;
  const playback = audioElement.play();
  if (playback && typeof playback.catch === "function") {
    playback.catch(() => {
      // Some browsers block audio until the user interacts with the page.
      showFeedback("Answer recorded. If sound is muted, check your browser's audio settings.", "neutral");
    });
  }
}

function drawAnswerRectangle(location, color) {
  const rectangle = new google.maps.Rectangle({
    bounds: location.bounds,
    strokeColor: color,
    strokeOpacity: 0.95,
    strokeWeight: 2,
    fillColor: color,
    fillOpacity: 0.28,
    clickable: false,
    map
  });

  answerRectangles.push(rectangle);
  const center = {
    lat: (location.bounds.north + location.bounds.south) / 2,
    lng: (location.bounds.east + location.bounds.west) / 2
  };
  map.panTo(center);

  // Extra feedback: reveal a short building fact in a Google Maps InfoWindow.
  const infoContent = `
    <div class="building-info">
      <strong>${escapeHtml(location.name)}</strong>
      <p>${escapeHtml(location.fact)}</p>
      <small>Campus map grid: ${escapeHtml(location.grid)}</small>
    </div>`;
  infoWindow.setContent(infoContent);
  infoWindow.setPosition(center);
  infoWindow.open({ map });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function clearMapRectangles() {
  answerRectangles.forEach(rectangle => rectangle.setMap(null));
  answerRectangles = [];
  if (infoWindow) infoWindow.close();
}

function advanceQuestion() {
  if (currentQuestion === questionOrder.length - 1) {
    finishQuiz();
    return;
  }
  currentQuestion += 1;
  hasAnswered = false;
  updateQuestion();
  showFeedback("Double-click the map to make your next guess.", "neutral");
  el.next.hidden = true;
  infoWindow.close();
}

function updateQuestion() {
  const location = questionOrder[currentQuestion];
  el.questionCount.textContent = `Question ${currentQuestion + 1} of ${questionOrder.length}`;
  el.questionName.textContent = location.name;
  el.questionHint.textContent = `Campus map grid: ${location.grid}`;
  el.progress.style.width = `${(currentQuestion / LOCATIONS.length) * 100}%`;
}

function updateStats() {
  el.correct.textContent = correct;
  el.incorrect.textContent = incorrect;
  el.progress.style.width =
    `${((currentQuestion + (hasAnswered ? 1 : 0)) / LOCATIONS.length) * 100}%`;
}

function showFeedback(message, type) {
  el.feedback.textContent = message;
  el.feedback.className = `feedback ${type}`;
}

function startTimer() {
  stopTimer();
  updateTimer();
  timerInterval = window.setInterval(updateTimer, 250);
}

function updateTimer() {
  if (!quizStarted) return;
  el.timer.textContent = formatTime(Math.floor((Date.now() - startTime) / 1000));
}

function stopTimer() {
  if (timerInterval !== null) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function finishQuiz() {
  quizStarted = false;
  stopTimer();
  const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
  const previousBest = Number(localStorage.getItem("matadorMapBestScore") || 0);
  const previousTime = Number(localStorage.getItem("matadorMapBestTime") || 0);

  if (correct > previousBest ||
      (correct === previousBest && (previousTime === 0 || elapsedSeconds < previousTime))) {
    localStorage.setItem("matadorMapBestScore", String(correct));
    localStorage.setItem("matadorMapBestTime", String(elapsedSeconds));
  }

  document.getElementById("final-score").textContent = `${correct} / ${LOCATIONS.length}`;
  document.getElementById("final-correct").textContent = correct;
  document.getElementById("final-incorrect").textContent = incorrect;
  document.getElementById("final-time").textContent = formatTime(elapsedSeconds);
  document.getElementById("best-score").textContent =
    `Best score: ${localStorage.getItem("matadorMapBestScore")} / ${LOCATIONS.length} · ` +
    formatTime(Number(localStorage.getItem("matadorMapBestTime") || 0));

  document.getElementById("final-message").textContent = correct === 5
    ? "Perfect score! You're a true CSUN campus expert."
    : correct >= 3
      ? "Nice work! You know your way around campus."
      : "Good effort! Take another round and learn the campus.";

  el.progress.style.width = "100%";
  el.next.hidden = true;
  el.restart.hidden = false;
  el.modal.hidden = false;
}

function resetQuiz() {
  stopTimer();
  quizStarted = false;
  hasAnswered = false;
  clearMapRectangles();
  currentQuestion = 0;
  correct = 0;
  incorrect = 0;
  el.timer.textContent = "00:00";
  el.progress.style.width = "0%";
  el.questionCount.textContent = "Question 1 of 5";
  el.questionName.textContent = "Ready for another round?";
  el.questionHint.textContent = "Press Start quiz when you're ready.";
  el.correct.textContent = "0";
  el.incorrect.textContent = "0";
  el.start.hidden = false;
  el.next.hidden = true;
  el.restart.hidden = true;
  el.modal.hidden = true;
  showFeedback("Your next round will use a new question order.", "neutral");
  if (map) map.setCenter(CAMPUS_CENTER);
}

function shuffle(items) {
  // Fisher-Yates shuffle randomizes the questions without duplicates.
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
