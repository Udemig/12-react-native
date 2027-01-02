import { EVENTS } from "@/lib/data";
import { createSelector, createSlice } from "@reduxjs/toolkit";
import { purchase } from "./tickets-slice";

// eventlerin veri yönetimi
const eventsSlice = createSlice({
  name: "events", // slice'ın adı
  initialState: { list: EVENTS, category: "Tümü" }, // başlangıç değerleri
  // eylemler
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },
  },
  // diğer slice'ta yazılan satın alma eylemi çalışınca koltukları doldur
  extraReducers: (builder) => {
    builder.addCase(purchase, (state, action) => {
      const event = state.list.find((e) => e.id === action.payload.eventId);
      event.sold.push(...action.payload.seats);
    });
  },
});

export const { setCategory } = eventsSlice.actions;
export default eventsSlice.reducer;

// Kendi Seçicilerimizi Oluşturma
// createSelector:  sonuç önbellekte tutar, liste değişmedikçe yeniden hesaplamaz
export const selectFeatured = createSelector([(store) => store.events.list], (list) =>
  list.filter((e) => e.featured),
);

// eventleri seçili kategoriye göre filtreleyip aylara göre gruplandır
export const selectSections = createSelector([(store) => store.events], (state) => {
  // seçili kategorideki eventleri filtreler
  const filtred =
    state.category === "Tümü" ? state.list : state.list.filter((e) => e.category == state.category);

  // evenlerin olduğu ayların dizisini oluşyur
  const months = [...new Set(filtred.map((e) => e.section))];

  // SectionList'in istediği biçim: [{ title: "Mart", data: [...] }]
  return months.map((month) => ({
    title: month,
    data: filtred.filter((e) => e.section === month),
  }));
});

// Seçici: id alır, seçici fonksiyonunu döndür
export const selectEvent = (id) => (store) => store.events.list.find((e) => e.id === id);
