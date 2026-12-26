import { createSlice } from "@reduxjs/toolkit";

// satın alınan biletlerin veri yönetimi
const ticketsSlice = createSlice({
  name: "tickets", // slice'ın adı
  initialState: { list: [] }, // başlangıç değerleri
});

export default ticketsSlice.reducer;
