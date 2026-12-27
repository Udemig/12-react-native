import { MAX_SEATS } from "@/lib/data";
import { createSlice } from "@reduxjs/toolkit";

// koltuk seçim ekranındaki veri yönetimi
const bookingSlice = createSlice({
  name: "booking", // slice'ın adı
  initialState: { eventId: null, seats: [] }, // başlangıç değerleri
  reducers: {
    startBooking: (state, action) => {
      // başka bir etkinliğe geçildiyse seçimi sıfırla
      if (state.eventId !== action.payload.id) {
        state.eventId = action.payload;
        state.seats = [];
      }
    },

    toggleSeat: (state, action) => {
      // koltuk seçme fonksiyonu
      const index = state.seats.indexOf(action.payload);
      // seçiliyse çıkar, değilse ve sınır dolmadıysa ekle
      if (index !== -1) state.seats.splice(index, 1);
      else if (state.seats.length < MAX_SEATS) state.seats.push(action.payload);
    },
  },
});

export const { startBooking, toggleSeat } = bookingSlice.actions;
export default bookingSlice.reducer;
