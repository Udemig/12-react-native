import { ROWS, SEATS_PER_ROW, zoneOf } from "@/lib/data.js";
import { toggleSeat } from "@/redux/booking-slice.js";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Pressable, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

const SeatMap = ({ sold }) => {
  const selected = useSelector((store) => store.booking.seats);
  const dispatch = useDispatch();

  const press = (seat) => {
    // hafif titreşim
    Haptics.selectionAsync();
    // store'a haber gönder
    dispatch(toggleSeat(seat));
  };

  return (
    <View className="px-3 mt-10">
      {ROWS.map((row) => (
        <View key={row} className={row === "C" || row === "F" ? "seat-row mt-4" : "seat-row"}>
          <Text className="row-letter">{row}</Text>

          {/* 1'den 10'a koltuk üretir */}
          {Array.from({ length: SEATS_PER_ROW }, (_, i) => {
            // C + 1 = C1
            const seat = row + (i + 1);
            const isSold = sold.includes(seat);
            const isOn = selected.includes(seat);

            return (
              <Pressable
                key={seat}
                disabled={isSold}
                className={`seat ${isSold ? "seat-sold" : isOn ? "seat-on" : zoneOf(seat).seat} ${i === 4 ? "mr-4" : ""}`}
                onPress={() => press(seat)}
              >
                {isOn && <Ionicons name="checkmark" size={14} color="#09090B" />}
              </Pressable>
            );
          })}

          <Text className="row-letter">{row}</Text>
        </View>
      ))}
    </View>
  );
};

export default SeatMap;
