import { router, useLocalSearchParams } from "expo-router";
import { View, ActivityIndicator, Pressable, Text, Linking } from "react-native";
import { useDetails } from "../../hooks/use-details";
import { SafeAreaView } from "react-native-safe-area-context";
import Backdrop from "../../components/backdrop";
import { Ionicons } from "@expo/vector-icons";
import LikeButton from "./../../components/like-button";
import Vinyl from "../../components/vinyl";
import { LinearGradient } from "expo-linear-gradient";
import { usePlayer } from "../../lib/player";
import clock from "../../lib/clock";
import { useFavorites } from "../../lib/favorites";

const DetailPage = () => {
  const { id } = useLocalSearchParams();
  const { song, loading } = useDetails(id);
  const { current, playing, progress, seconds, duration, toggle } = usePlayer();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading || !song)
    return (
      <View className="screen items-center justify-center">
        <ActivityIndicator color="#A855F7" size="large" />
      </View>
    );

  // bu detay safayasındaki şarkı oynuyor mu?
  const shown = current?.trackId === Number(id);
  const isPlaying = shown && playing;

  return (
    <SafeAreaView className="screen">
      <Backdrop url={song?.artworkUrl100} />

      {/* Üst Kısım */}
      <View className="mx-5 flex-row items-center justify-between mt-5">
        <Pressable className="btn-round active:scale-90" onPress={() => router.back()}>
          <Ionicons name="chevron-down" size={24} color="white" />
        </Pressable>
        <Text className="caption">Şimdi Çalıyor</Text>
        <View className="btn-round">
          <LikeButton
            size={24}
            active={isFavorite(song.trackId)}
            onPress={() => toggleFavorite(song)}
          />
        </View>
      </View>

      {/* Plak  */}
      <View className="mt-8 items-center">
        <Vinyl url={song.artworkUrl100} spinning={isPlaying} />
      </View>

      {/* Bilgiler */}
      <View className="mt-8 px-8">
        <Text className="title text-3xl">{song.trackName}</Text>
        <Text className="heading mt-1 text-white/70">{song.artistName}</Text>

        <View className="mt-3 flex-row flex-wrap">
          <View className="chip">
            <Text className="chip-text">{song.primaryGenreName}</Text>
          </View>

          {song.collectionName && (
            <View className="chip max-w-[220px]">
              <Text className="chip-text" numberOfLines={1}>
                {song.collectionName}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* İlerleme Çubuğu */}
      <View className="mt-8 px-8">
        <View className="h-1.5 overflow-hidden rounded-full bg-white/15">
          <View style={{ width: `${(shown ? progress : 0) * 100}%`, height: "100%" }}>
            <LinearGradient
              colors={["#A855F7", "#EC4899"]}
              style={{ flex: 1 }}
              start={{ x: 0, y: 0 }}
              end={{ y: 1, x: 0 }}
            />
          </View>
        </View>
        <View className="mt-2 flex-row justify-between">
          <Text className="caption">{clock(shown ? seconds : 0)}</Text>
          <Text className="caption">{clock(shown ? duration : 30)}</Text>
        </View>
      </View>

      {/* Oynat Butonu */}
      <View className="mt-6 items-center">
        <Pressable className="btn-play active:scale-90" onPress={() => toggle(song)}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={36}
            style={{ marginLeft: isPlaying ? 0 : 4 }}
          />
        </Pressable>
        <Text className="body mt-3 text-sm">30 saniyelik önizleme</Text>
      </View>

      {/* Apple Music Butonu */}
      <View className="mt-auto items-center px-8">
        <Pressable
          className="btn-primary w-full active:scale-95"
          onPress={() => Linking.openURL(song.trackViewUrl)}
        >
          <Ionicons name="logo-apple" size={20} />
          <Text className="btn-primary-text">Apple Music'te Aç</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default DetailPage;
