"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [query, setQuery] = useState("");
  const [recentStations, setRecentStations] = useState<
    { station_name: string; count: number }[]
  >([]);
  const router = useRouter();

  useEffect(() => {
    async function fetchRecent() {
      const { data } = await supabase.rpc("get_station_counts");
      if (data) setRecentStations(data);
    }
    fetchRecent();
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const station = query.trim();
    if (station) {
      router.push(`/${encodeURIComponent(station)}`);
    }
  }

  return (
    <div>
      {/* Hero */}
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold mb-3">
          どの駅で、1人飲みする？
        </h1>
        <p className="text-[var(--color-warm-600)] mb-8">
          駅名を入れるだけ。
          <br />
          「ここで1人飲みしてよかった」が見つかります。
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} className="max-w-md mx-auto">
          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="駅名を入力（例：池袋）"
              className="flex-1 px-4 py-3 rounded-lg border border-[var(--color-warm-300)] bg-white text-base focus:outline-none focus:ring-2 focus:ring-[var(--color-warm-400)] placeholder:text-[var(--color-warm-400)]"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-[var(--color-warm-800)] text-white font-medium hover:bg-[var(--color-warm-700)] transition-colors"
            >
              探す
            </button>
          </div>
        </form>
      </div>

      {/* Recent stations */}
      {recentStations.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-medium text-[var(--color-warm-600)] mb-3">
            投稿のある駅
          </h2>
          <div className="flex flex-wrap gap-2">
            {recentStations.map((s) => (
              <a
                key={s.station_name}
                href={`/${encodeURIComponent(s.station_name)}`}
                className="px-4 py-2 rounded-full border border-[var(--color-warm-300)] bg-white text-sm hover:bg-[var(--color-warm-100)] transition-colors"
              >
                {s.station_name}
                <span className="ml-1.5 text-[var(--color-warm-500)]">
                  {s.count}件
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* About */}
      <div className="mt-16 p-6 rounded-xl bg-white border border-[var(--color-warm-200)]">
        <h2 className="font-bold mb-3">ひとり飲みポストとは？</h2>
        <p className="text-sm text-[var(--color-warm-700)] leading-relaxed">
          「ここで1人飲みしてよかった」という体験だけが集まる掲示板です。
          <br />
          点数もランキングもありません。あるのは「なぜ良かったか」の言葉だけ。
          <br />
          誰かの「良かった」が、あなたの次の1人飲みの背中を押します。
        </p>
      </div>
    </div>
  );
}
