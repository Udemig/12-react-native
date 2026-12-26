import { CATEGORIES } from "@/lib/data";
import { Pressable, ScrollView, Text } from "react-native";

const CategoryChips = () => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-5">
      {CATEGORIES.map((category) => (
        <Pressable key={category} className="chip">
          <Text className="chip-text">{category}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
};

export default CategoryChips;
