import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  ActivityIndicator,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GENRES } from "./../lib/constants";
import { useSongs } from "../hooks/use-songs";
import { useDebounce } from "../hooks/use-debounce";
import { FeaturedCarousel } from "../components/featured-carousel";
import Backdrop from "../components/backdrop";
import SongRow from "./../components/song-row";
import { useFavorites } from "../lib/favorites";
import { router } from "expo-router";

const HomePage = () => {
  const [genre, setGenre] = useState(GENRES[0]);
  const [active, setActive] = useState(0);
  const [text, setText] = useState("");
  const term = useDebounce(text.trim() || genre.term);

  // yazı varsa onu, yoksa seçili sanatçıyı ara
  const { loading, error, songs } = useSongs(term);
  const { favorites } = useFavorites();

  // öne çıkarılan şarlıları ayır
  const featured = songs?.slice(0, 6);
  const rest = songs?.slice(6);

  // Öne Çıkan Kısmı
  const header = (
    <View>
      {/* Üst Kısım */}
      <View className="mx-5 mb-5 mt-3 flex-row items-center justify-between">
        <View>
          <Text className="caption">Keşfet</Text>
          <Text className="title">Nota</Text>
        </View>
        <Pressable className="btn-round active:scale-90" onPress={() => router.push("/favorites")}>
          <Ionicons name="library" size={20} color="white" />
          {favorites.length > 0 && (
            <View className="absolute -right-1 -top-1 h-5 min-w-5 items-center justify-center rounded-full bg-hot px-1">
              <Text className="font-outfit-semibold text-[11px] text-white">
                {favorites.length}
              </Text>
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
            const on = !text && g.label === genre.label;

            return (
              <Pressable
                key={g.term}
                className={on ? "chip-active" : "chip"}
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
          <FeaturedCarousel songs={featured} onActive={setActive} />
          {/* pagination */}
          <View className="mt-4 flex-row justify-center">
            {featured.map((i, key) => (
              <View
                key={key}
                className={
                  key === active
                    ? "mx-1 h-1.5 w-6 rounded-full bg-white"
                    : "mx-1 h-1.5 w-1.5 rounded-full bg-white/30"
                }
              />
            ))}
          </View>
          {rest.length > 0 && <Text className="section">Tüm Şarkılar</Text>}
        </>
      )}
    </View>
  );

  return (
    <SafeAreaView>
      {/* Öne Çıkana Göre Değişen Arkaplan */}
      <Backdrop url={featured?.[active]?.artworkUrl100} />

      {/* Tüm Şarkılar Listesi */}
      <FlatList
        data={loading || error ? [] : rest}
        keyExtractor={(song) => song.trackId}
        ListHeaderComponent={header}
        contentContainerClassName="pb-40"
        showsHorizontalScrollIndicator={false}
        keyboardDismissMode="on-drag"
        renderItem={({ item, index }) => (
          <View className="px-5">
            <SongRow song={item} rank={6 + index + 1} index={index} />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default HomePage;
