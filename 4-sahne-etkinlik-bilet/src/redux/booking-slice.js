import { createSlice } from "@reduxjs/toolkit";

// koltuk seçim ekranındaki veri yönetimi
const bookingSlice = createSlice({
  name: "booking", // slice'ın adı
  initialState: { eventId: null, seats: [] }, // başlangıç değerleri
});

export default bookingSlice.reducer;
