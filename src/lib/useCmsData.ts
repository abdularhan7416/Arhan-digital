import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

/**
 * Loads CMS-managed rows from Supabase. Returns the rows, plus `source` so the
 * UI knows whether to merge with (or fall back to) the built-in data files.
 * Built-in data is used whenever the table is empty or unreachable, so the
 * live site never breaks because of a CMS change.
 */
export function useCmsData<T extends { id?: string }>(
  table: string,
  fallback: T[],
  options: {
    orderBy?: string;
    ascending?: boolean;
    filter?: Record<string, unknown>;
  } = {},
): { data: T[]; loading: boolean; fromCms: boolean } {
  const [data, setData] = useState<T[]>(fallback);
  const [loading, setLoading] = useState(true);
  const [fromCms, setFromCms] = useState(false);

  useEffect(() => {
    let active = true;
    if (!supabase) {
      setLoading(false);
      return;
    }
    let query = supabase
      .from(table)
      .select(
        table === "site_settings"
          ? "seo_title,seo_description,social_links"
          : "*",
      );
    if(table==="blog_posts") query=query.or("published_at.is.null,published_at.lte."+new Date().toISOString());
    if (options.filter) {
      for (const [key, value] of Object.entries(options.filter)) {
        query = query.eq(key, value);
      }
    }
    if (options.orderBy) {
      query = query.order(options.orderBy, {
        ascending: options.ascending ?? true,
      });
    }
    query.then(({ data: rows, error }) => {
      if (!active) return;
      if (!error && rows && (rows.length > 0 || table === "blog_posts")) {
        setData(rows as unknown as T[]);
        setFromCms(true);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, JSON.stringify(options)]);

  return { data, loading, fromCms };
}
