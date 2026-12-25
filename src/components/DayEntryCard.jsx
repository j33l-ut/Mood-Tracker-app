import { Card, CardContent, Typography } from "@mui/material";

function DayEntryCard({ entry }) {
  return (
    <Card sx={{ mb: 2, p: 1 }}>
      <CardContent>
        <Typography variant="h6">{entry.date}</Typography>
        <Typography>Mood: {entry.mood}/5</Typography>
        <Typography>Sleep: {entry.sleep} h</Typography>
      </CardContent>
    </Card>
  );
}

export default DayEntryCard;