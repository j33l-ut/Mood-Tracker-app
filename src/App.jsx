import { useState } from "react";
import DayEntryCard from "./components/DayEntryCard";
import DayEntryForm from "./components/DayEntryForm";

const testData = [
  { id: 1, date: "2026-06-01", mood: 3, sleep: 7 },
  { id: 2, date: "2026-06-03", mood: 4, sleep: 8.5 },
];

function App() {
  const [entries, setEntries] = useState(testData);

  function handleAddEntry(newEntry) {
    setEntries((prev) => [...prev, { ...newEntry, id: Date.now() }]);
  }

  return (
    <div>
      <h1>Mood & Sleep Tracker</h1>
      <DayEntryForm onAddEntry={handleAddEntry} />
      {entries.map((entry) => (
        <DayEntryCard key={entry.id} entry={entry} />
      ))}
    </div>
  );
}

export default App;