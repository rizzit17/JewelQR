import { useEffect, useState } from "react";
import { listenToInventory } from "../firebase/firestore";

export function useInventory(options = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToInventory((nextItems) => {
      setItems(nextItems);
      setLoading(false);
    }, options);

    return unsubscribe;
  }, [options.createdBy, options.limitCount]);

  return { items, loading };
}
