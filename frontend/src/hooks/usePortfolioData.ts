import { useEffect, useState } from "react";

import { api } from "../lib/api";
import { fallbackData } from "../data/fallback";
import type { HomePayload } from "../types";

export function usePortfolioData() {
  const [data, setData] = useState<HomePayload>(fallbackData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await api.get<HomePayload>("/home/");
        if (active && response.data) {
          setData({ ...fallbackData, ...response.data });
        }
      } catch {
        if (active) {
          setData(fallbackData);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  return { data, loading };
}
