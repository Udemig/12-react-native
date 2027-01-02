import { createSlice, nanoid } from "@reduxjs/toolkit";

// satın alınan biletlerin veri yönetimi
const ticketsSlice = createSlice({
  name: "tickets", // slice'ın adı
  initialState: { list: [] }, // başlangıç değerleri
  reducers: {
    purchase: {
      // prepare: action oluşmadan önce bilete benzersiz bir kod ekler
      prepare: (order) => ({
        payload: { ...order, code: nanoid(8).toUpperCase() },
      }),

      reducer: (state, action) => {
        // unshift: başa ekler, en yeni bilet en üstte görünür
        state.list.unshift(action.payload);
      },
    },
  },
});

export const { purchase } = ticketsSlice.actions;

export default ticketsSlice.reducer;
