import { configureStore } from "@reduxjs/toolkit";
import bookingReducer from "./booking-slice";
import eventsReducer from "./events-slice";
import ticketsReducer from "./tickets-slice";

const store = configureStore({
  // soldaki adlar state'teki adlar olur: state.events, state.booking, state.tickets
  reducer: {
    events: eventsReducer,
    booking: bookingReducer,
    tickets: ticketsReducer,
  },
});

export default store;
