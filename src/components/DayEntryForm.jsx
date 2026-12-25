import { useState } from "react";
import { Box, Button, MenuItem, TextField } from "@mui/material";

function DayEntryForm({ onAddEntry }) {
  const [mood, setMood] = useState(3);
  const [sleep, setSleep] = useState(7);

  function handleSubmit(event) {
    event.preventDefault();
    onAddEntry({
      date: new Date().toISOString().split("T")[0],
      mood: Number(mood),
      sleep: Number(sleep),
    });
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", gap: 2, mb: 3 }}>
      <TextField
        select
        label="Mood"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <MenuItem key={n} value={n}>
            {n}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        type="number"
        label="Sleep (h)"
        value={sleep}
        onChange={(e) => setSleep(e.target.value)}
        inputProps={{ min: 0, max: 24, step: 0.5 }}
      />

      <Button type="submit" variant="contained">
        Add
      </Button>
    </Box>
  );
}

export default DayEntryForm;