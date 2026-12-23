import { useEffect, useState } from "react";

// Aranıcak id değişince şarkıları getirir.
export function useDetails(id) {
  const [song, setSong] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // bileşen ekrana geline api isteği at
  useEffect(() => {
    fetch(`https://itunes.apple.com/lookup?id=${id}`)
      .then((res) => res.json())
      .then((data) => setSong(data.results[0]))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // hook'Un çağrıldığı yere verileri return et
  return { song, loading, error };
}
