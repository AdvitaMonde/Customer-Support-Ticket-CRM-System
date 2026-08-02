import { useEffect, useState } from "react";

/**
 * Debounces a fast-changing value (e.g. search input) so expensive
 * work (API calls) only fires after the user pauses typing.
 */
const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};

export default useDebounce;
