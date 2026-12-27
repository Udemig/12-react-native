import { CATEGORIES } from "@/lib/data";
import { setCategory } from "@/redux/events-slice";
import { Pressable, ScrollView, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";

const CategoryChips = () => {
  // store'da saklanana aktif kategori verisine eriş
  const active = useSelector((store) => store.events.category);
  // store'a action'ları göndermek için kullandığımız fonksiyon
  const dispatch = useDispatch();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-5">
      {CATEGORIES.map((category) => {
        const isActive = category === active;

        return (
          <Pressable
            key={category}
            className={isActive ? "chip-active" : "chip"}
            // butona tıklanınca setCategory aksiyonunu store'a gönder
            onPress={() => dispatch(setCategory(category))}
          >
            <Text className={isActive ? "chip-text-active" : "chip-text"}>{category}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

export default CategoryChips;
