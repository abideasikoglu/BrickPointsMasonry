# Brick & Points Game

**Brick & Points Game**, prepared by **Dr. Abide Aşıkoğlu** for **Bend & Break Masonry Workshop 2026, TU Delft**.

A live, Kahoot-style lecture quiz: questions on the projector, students answer on their phones, and the fastest correct answers score the most points. A live leaderboard after each question, a podium with confetti at the end, and anonymous feedback from students.

## Pages
| Page | Who | What |
|---|---|---|
| `index.html` | Students | Join with a name, answer on the phone |
| `host.html` | Lecturer (login) | Lobby with QR code, questions, reveal, leaderboard, podium, results download |
| `editor.html` | Lecturer (login) | Write questions, answers, timing and images |

Shared settings live in `common.js` and the shared look in `common.css`. Question images go in `images/`. Live data runs on Firebase Realtime Database; the security rules are in `database.rules.json` (paste into the Firebase console, not served from here).

## Licence
GNU Affero General Public License v3.0. You may use, change and share this quiz, as long as the credit and licence stay with it and any changed version you share or run online is also shared under the same licence.
