import { useEffect, useState } from "react";

// Kullanıcı yazmayı bırakana kadar bekler; her tuşta istek atmayı önler.
export function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
