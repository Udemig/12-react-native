import { useEffect, useState } from "react";

// Arama terimi değişince şarkıları getirir.
export function useSongs(term) {
  const [songs, setSongs] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // bileşen ekrana geline api isteği at
  useEffect(() => {
    setLoading(true);

    const params = new URLSearchParams({
      term,
      entity: "song",
      country: "TR",
      limit: 60,
    });

    fetch(`https://itunes.apple.com/search?${params}`)
      .then((res) => res.json())
      .then((data) => setSongs(data.results))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [term]);

  // hook'Un çağrıldığı yere verileri return et
  return { songs, loading, error };
}
