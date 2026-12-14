import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { View, Text, Pressable, TextInput, ScrollView, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GENRES } from "./../lib/constants";
import { useSongs } from "../hooks/use-songs";
import { useDebounce } from "../hooks/use-debounce";
import { FeaturedCarousel } from "../components/featured-carousel";

const HomePage = () => {
  const [text, setText] = useState("");
  const [genre, setGenre] = useState(GENRES[0]);
  const term = useDebounce(text.trim() || genre.term);

  // yazı varsa onu, yoksa seçili sanatçıyı ara
  const { loading, error, songs } = useSongs(term);

  // öne çıkarılan şarlıları ayır
  const featured = songs?.slice(0, 6);
  const rest = songs?.slice(6);

  return (
    <SafeAreaView>
      {/* Üst Kısım */}
      <View className="mx-5 mb-5 mt-3 flex-row items-center justify-between">
        <View>
          <Text className="caption">Keşfet</Text>
          <Text className="title">Nota</Text>
        </View>
        <Pressable className="btn-round active:scale-90">
          <Ionicons name="library" size={20} color="white" />
          {1 && (
            <View className="absolute -right-1 -top-1 h-5 min-w-5 items-center justify-center rounded-full bg-hot px-1">
              <Text className="font-outfit-semibold text-[11px] text-white">5</Text>
            </View>
          )}
        </Pressable>
      </View>

      {/* Search */}
      <View className="search-box">
        <Ionicons name="search" size={20} color="rgba(255,255,255,0.6)" />
        <TextInput
          className="search-input"
          placeholder="Şarkı veya sanatçı ara"
          placeholderTextColor="rgba(255,255,255,0.4)"
          returnKeyType="search"
          autoCorrect={false}
          value={text}
          onChangeText={setText}
        />

        {text.length > 0 && (
          <Pressable onPress={() => setText("")} hitSlop={10}>
            <Ionicons name="close-circle" size={20} color="rgba(255,255,255,0.5)" />
          </Pressable>
        )}
      </View>

      {/* Seçenek Çipleri */}
      <View className="pt-4">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="px-5"
        >
          {GENRES.map((g) => {
            return (
              <Pressable
                className="chip"
                onPress={() => {
                  setText("");
                  setGenre(g);
                }}
              >
                <Text className="chip-text">{g.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {loading ? (
        <View className="box">
          <ActivityIndicator color="#A855F7" size="large" />
        </View>
      ) : error ? (
        <View className="h-80 items-center justify-center px-10">
          <Ionicons name="cloud-offline" size={48} color="rgba(255,255,255,0.4)" />
          <Text className="heading">Bağlanamadık</Text>
          <Text className="body mt-1 text-center">{error}</Text>
        </View>
      ) : songs.length === 0 ? (
        <View className="h-80 items-center justify-center px-10">
          <Ionicons name="musical-notes" size={48} color="rgba(255,255,255,0.4)" />
          <Text className="heading">Sonuç Yok</Text>
          <Text className="body mt-1 text-center">Başka bir şey aramayı dene.</Text>
        </View>
      ) : (
        <>
          <Text className="section">Öne Çıkanlar</Text>
          <FeaturedCarousel songs={songs} onActive={() => {}} />
        </>
      )}
    </SafeAreaView>
  );
};

export default HomePage;
