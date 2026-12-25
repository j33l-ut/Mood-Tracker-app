import { useState } from "react";

const testData = [
  { id: 1, date: "2026-06-01", mood: 3, sleep: 7 },
  { id: 2, date: "2026-06-03", mood: 4, sleep: 8.5 },
];

function App() {
  const [entries] = useState(testData);

  return (
    <div>
      <h1>Mood & Sleep Tracker</h1>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            {entry.date}: mood {entry.mood}/5, sleep {entry.sleep} h
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;