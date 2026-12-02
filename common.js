// Shared settings and helpers for index.html (phones), host.html (projector) and editor.html.
// Change something here once and every page follows.

export const firebaseConfig = {
  apiKey: "AIzaSyCrRrSj14sA6WmXGrQavmRepWCw3u1i5Qc",
  authDomain: "brick-and-points.firebaseapp.com",
  databaseURL: "https://brick-and-points-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "brick-and-points",
  storageBucket: "brick-and-points.firebasestorage.app",
  messagingSenderId: "177218825433",
  appId: "1:177218825433:web:290a672bb63285472322c8"
};

// Credit line, shown in the lobby, on the final leaderboard and on the phone join screen
export const CREDIT = "Brick & Points Game, prepared by Dr. Abide Aşıkoğlu for Bend & Break Masonry Workshop 2026, TU Delft.";

// List layout (one column) instead of the 2 × 2 grid, on the projector and on phones.
// Chosen per question with the "Show answers as a list" tick box in the editor (saved as q.list).
// Questions saved before that tick box existed fall back to the old automatic rule:
// a list if any option is longer than LIST_LAYOUT_CHARS characters.
export const LIST_LAYOUT_CHARS = 30;
export function autoList(q) {
  return !!q && q.type !== "truefalse" && labelsFor(q).some((l) => String(l).length > LIST_LAYOUT_CHARS);
}
export function useList(q) {
  if (!q || q.type === "truefalse") return false;
  return typeof q.list === "boolean" ? q.list : autoList(q);
}

// Answer colours from the TU Delft palette: dark blue, orange, yellow, cyan.
// Chosen so all four stay distinct for red-green and blue-yellow colour blindness (the shapes help too).
export const colours = ["#0C2340", "#EC6842", "#FFB81C", "#00A6D6"];
export const textOn  = ["#FFFFFF", "#0C2340", "#0C2340", "#0C2340"];   // readable text colour on each
export const shapes = ["▲", "◆", "●", "■"];

export const GET_READY = 5;      // seconds of "Get ready" before the first question
export const REVEAL_DELAY = 1.5; // seconds to wait for last-moment taps before scoring
export const READ_TIME = 5;      // first seconds of each question: reading only, buttons locked
                                 // (with a 20 s question, answering is open for 15 s, so 15 points max)

// The button labels of a question, in position order (0, 1, 2, 3).
export function labelsFor(q) {
  if (!q) return [];
  if (q.type === "truefalse") return ["True", "False"];
  const o = q.options || [];
  return Array.isArray(o) ? o : Object.keys(o).sort((a, b) => a - b).map((k) => o[k]);
}

// The answer key as a position number. True = 0, False = 1.
// (Also accepts an old true/false value or a "0" text, so a slip in the console can't break the reveal.)
export function normKey(k) {
  if (typeof k === "boolean") return k ? 0 : 1;
  if (typeof k === "string" && k.trim() !== "") return Number(k);
  return k;
}

// Your scoring rule: whole seconds left, rounded down, at least 1 point for a correct answer.
// Answering only opens after READ_TIME, so the maximum is duration − READ_TIME (15 for a 20 s question).
export function pointsFor(correct, at, startedAt, duration) {
  if (!correct) return 0;
  const left = duration - (at - startedAt - GET_READY * 1000) / 1000;
  if (left <= -REVEAL_DELAY) return 0;
  return Math.max(1, Math.min(duration - READ_TIME, Math.floor(left)));
}

// Players sorted by score. Equal scores share a place (1, 2, 2, 4).
export function rankPlayers(players) {
  const list = Object.entries(players || {})
    .filter(([, p]) => p && p.name)
    .map(([uid, p]) => ({ uid, name: p.name, score: p.score || 0 }));
  list.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  list.forEach((p, i) => {
    p.rank = i > 0 && p.score === list[i - 1].score ? list[i - 1].rank : i + 1;
  });
  return list;
}

// 1 → "1st", 2 → "2nd", 23 → "23rd"
export function ordinal(n) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
