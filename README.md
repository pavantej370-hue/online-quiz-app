# Online Quiz App — Starter

A minimal, vanilla JavaScript quiz app with:
- Multiple-choice questions
- Per-question countdown timer
- Score + review at the end
- Restart & optional time-per-question control
- Keyboard shortcuts (1–9 to answer, Enter for Next)

## ✨ How to run
1. **Download** this folder or the ZIP.
2. Open `index.html` in your browser (double-click is fine).
3. Click **Start Quiz**.

## 🛠️ Edit questions
Open `questions.js` and modify the `window.QUIZ_QUESTIONS` array.
```js
{
  question: "Your question?",
  options: ["A", "B", "C", "D"],
  answerIndex: 0 // index in the options array
}
```
> Tip: keep 3–6 options per question.

## 🧭 Step-by-step: Build it yourself
1. **Plan features**: start screen → quiz screen with options + timer → result screen.
2. **Create files**: `index.html`, `style.css`, `script.js`, `questions.js`.
3. **HTML structure**: three sections for start, quiz, results. Wire buttons with IDs.
4. **CSS styling**: card layout, buttons, states for `.correct` / `.wrong`.
5. **Data**: an array of question objects with `options` and `answerIndex`.
6. **State** in JS: `current`, `score`, `perQuestionSeconds`, `timeLeft`, `timerId`, `hasAnswered`.
7. **Render function**: show the current question + options and reset timer.
8. **Timer**: `setInterval` that decrements `timeLeft`; when 0 → lock options and enable Next.
9. **Answer handler**: mark correct/wrong, update `score`, save to `reviews`, enable Next.
10. **Next**: advance index or show results.
11. **Results**: show final score and build a review list.
12. **Restart**: clear timers and return to start screen.
13. **Polish**: shuffle questions, keyboard shortcuts, accessibility labels.
14. **Test**: try timing out, skipping, selecting wrong/correct answers.
15. **Deploy**: push to GitHub → **Settings → Pages → Deploy from branch** (root). Or drag-drop to Netlify.

## 🚀 Ideas to extend
- Category selection & difficulty levels
- Persistent high scores via `localStorage`
- Negative marking or weighted questions
- Fetch questions from an API
- “Review mode” with explanations
- Progress bar animation

## 🧩 React version (outline)
- Create app (`npm create vite@latest` → React).
- Components: `Start`, `Quiz`, `Result`.
- Global state with `useReducer`; timer with `useEffect`.
- Store questions in JSON or fetch from API.
- Deploy with Vercel/Netlify.
