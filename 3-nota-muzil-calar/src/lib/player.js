import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { createContext, useContext, useMemo, useState } from "react";

// Tek bir ses oynatıcı, tüm uygulamada ortak: liste, detay ve mini oynatıcı aynısını kullanır.
const PlayerContext = createContext(null);

// Context Sağlayıcı
export const PlayerProvider = ({ children }) => {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);
  const [current, setCurrent] = useState(null);

  const value = useMemo(() => {
    const duration = status.duration || 30;

    return {
      current,
      playing: status.playing,
      progress: Math.min(status.currentTime / duration, 1),
      seconds: status.currentTime,
      duration,
      pause: () => player.pause(),
      toggle: (song) => {
        console.log(song);
        // aynı şarkıysa durdur
        if (current?.trackId === song.trackId) {
          // aynı şarkı: durdur / devam et
          if (status.playing) player.pause();
          else player.play();
          return;
        }

        // yeni şarkıysa: kaynağı değiştir ve çal
        setCurrent(song);
        player.replace({
          uri: song.previewUrl,
        });
        player.play;
      },
    };
  }, [current, status, player]);

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
};

// Contexte Abone Olma Fonksiyonu
export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("PlayerProvider kesik");
  return context;
}
