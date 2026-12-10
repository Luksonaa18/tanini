"use client";

import { useCartStore } from "@/app/store/cart";
import { useEffect } from "react";

export default function CartHydration() {
  useEffect(() => {
    const hydrate = async () => {
      try {
        await useCartStore.persist.rehydrate();
      } finally {
        useCartStore.setState({ ready: true });
      }
    };

    void hydrate();
  }, []);

  return null;
}
