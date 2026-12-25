import { useEffect, useState } from "react";
import DayEntryCard from "./components/DayEntryCard";
import DayEntryForm from "./components/DayEntryForm";
import { addEntry, getEntries } from "./services/entries";

function App() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    getEntries().then(setEntries);
  }, []);

  async function handleAddEntry(newEntry) {
    const savedEntry = await addEntry(newEntry);
    setEntries((prev) => [...prev, savedEntry]);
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