import { FlatList, SectionList, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import { EVENTS } from "../../lib/data";
import CategoryChips from "./../../components/category-chips";
import FeaturedCard from "./../../components/featured-card";

export default function DiscoverScreen() {
  // store'da tutulan veriye abone olmaya yarar
  const { list, category } = useSelector((store) => store.events);

  // kartlar ekrandan 60px dar
  const cardWidth = useWindowDimensions().width - 60;

  // header bölümü
  const header = (
    <View>
      <View className="px-5 pb-5 pt-10">
        <Text className="caption ">İSTANBUL · BU SEZON</Text>
        <Text className="title mt-1">Keşfet</Text>
      </View>

      {/* Öne çıkanlar */}
      <FlatList
        horizontal
        data={EVENTS.filter((e) => e.featured)}
        keyExtractor={(e) => e.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <FeaturedCard event={item} width={cardWidth} />}
        // kaydırma bırakılınca kart hizasında dur: kart genişliği + 16px boşluk (mr-4)
        snapToInterval={cardWidth + 16}
        // parmak kalkınca hızlı yavaşla, kartlar uçup gitmesin
        decelerationRate="fast"
        // içeriğe boşluk ver
        contentContainerClassName="px-5"
      />

      <View className="pt-6">
        <CategoryChips />
      </View>
    </View>
  );

  return (
    <SafeAreaView className="screen" edges={["top"]}>
      {/* SectionList: başlıklı gruplar halinde liste (aylara göre) */}
      <SectionList
        // her bölüm { title, data } biçiminde: title ay adı, data o ayın etkinlikleri
        sections={[
          { title: "Ocak", data: ["Etkinlik 1", "Etkinlik 2"] },
          { title: "Şubat", data: ["Etkinlik 3", "Etkinlik 4"] },
          { title: "Mart", data: ["Etkinlik 5", "Etkinlik 6"] },
        ]}
        keyExtractor={(e) => e}
        // listenin üstünde duran bileşen
        ListHeaderComponent={header}
        // her ayın başlığını renderla
        renderSectionHeader={({ section }) => <Text className="section">{section.title}</Text>}
        // her ayın içindeki her etkinliği renderla
        renderItem={({ item, index }) => <Text className="chip chip-text">{item}</Text>}
        // kaydırırken ay başlığı üstte yapışık kalır
        stickySectionHeadersEnabled
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-10"
      />
    </SafeAreaView>
  );
}
