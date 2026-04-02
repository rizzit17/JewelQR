import { useEffect, useState } from "react";
import { listenToRates } from "../../firebase/firestore";

export function useRates() {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToRates((nextRates) => {
      setRates(nextRates);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return { rates, loading };
}
