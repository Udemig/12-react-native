import { EVENTS } from "@/lib/data";
import { createSlice } from "@reduxjs/toolkit";

// eventlerin veri yönetimi
const eventsSlice = createSlice({
  name: "events", // slice'ın adı
  initialState: { list: EVENTS, category: "Tümü" }, // başlangıç değerleri
});

export default eventsSlice.reducer;
