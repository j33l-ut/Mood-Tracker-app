import axios from "axios";

const API_URL = "http://localhost:3001/entries";

export async function getEntries() {
  const response = await axios.get(API_URL);
  return response.data;
}

export async function addEntry(entry) {
  const response = await axios.post(API_URL, entry);
  return response.data;
}