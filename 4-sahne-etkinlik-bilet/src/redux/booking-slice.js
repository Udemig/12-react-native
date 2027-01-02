import { MAX_SEATS, zoneOf } from "@/lib/data";
import { createSelector, createSlice } from "@reduxjs/toolkit";
import { purchase } from "./tickets-slice";

// başlangıç statei
const initialState = { eventId: null, seats: [] };

// koltuk seçim ekranındaki veri yönetimi
const bookingSlice = createSlice({
  name: "booking", // slice'ın adı
  initialState, // başlangıç değerleri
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

  // satın alma anında sepeti boşaltır
  extraReducers: (builder) => {
    // ticketSlice'da yazdığımız satın alma aksiyonu çalışınca state'i temizle
    builder.addCase(purchase, () => initialState);
  },
});

export const { startBooking, toggleSeat } = bookingSlice.actions;
export default bookingSlice.reducer;

// seçili koltukların toplam fiyatı
export const selectTotal = createSelector(
  // ilk olarak abone olunacak verileri belirle
  [(store) => store.booking, (store) => store.events.list],
  // sonra hesaplamayı yapıyoruz
  (booking, list) => {
    // bileti satın alınan eventi bul
    const event = list.find((e) => e.id == booking.eventId);

    // bulamazsan 0 dön
    if (!event) return 0;

    // her koltuğun bölge fiyatını toplar
    return booking.seats.reduce((sum, seat) => sum + event.price[zoneOf(seat).key], 0);
  },
);
