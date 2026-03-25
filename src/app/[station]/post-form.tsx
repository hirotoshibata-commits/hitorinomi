"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function PostForm({ stationName }: { stationName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [shopName, setShopName] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!shopName.trim() || !reason.trim()) return;

    setSubmitting(true);
    const { error } = await supabase.from("posts").insert({
      station_name: stationName,
      shop_name: shopName.trim(),
      reason: reason.trim(),
    });

    if (!error) {
      setShopName("");
      setReason("");
      setIsOpen(false);
      router.refresh();
    }
    setSubmitting(false);
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full py-3 rounded-xl border-2 border-dashed border-[var(--color-warm-300)] text-[var(--color-warm-600)] hover:border-[var(--color-warm-400)] hover:text-[var(--color-warm-700)] transition-colors"
      >
        + 1人飲みしてよかったお店を投稿する
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 rounded-xl bg-white border border-[var(--color-warm-200)]"
    >
      <h2 className="font-bold mb-4">
        {stationName}駅で、よかったお店を教えてください
      </h2>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">お店の名前</label>
        <input
          type="text"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          placeholder="例：やきとん○○"
          className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-warm-300)] bg-[var(--color-warm-50)] focus:outline-none focus:ring-2 focus:ring-[var(--color-warm-400)] placeholder:text-[var(--color-warm-400)]"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">
          なぜ良かったですか？
        </label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="例：カウンター6席の小さい店。マスターが絶妙に放っておいてくれる。煮込みが驚くほど丁寧で、1人だからこそ味に集中できた。"
          rows={4}
          className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-warm-300)] bg-[var(--color-warm-50)] focus:outline-none focus:ring-2 focus:ring-[var(--color-warm-400)] placeholder:text-[var(--color-warm-400)] resize-none"
          required
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-2.5 rounded-lg bg-[var(--color-warm-800)] text-white font-medium hover:bg-[var(--color-warm-700)] transition-colors disabled:opacity-50"
        >
          {submitting ? "投稿中..." : "投稿する"}
        </button>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="px-4 py-2.5 rounded-lg text-[var(--color-warm-600)] hover:bg-[var(--color-warm-100)] transition-colors"
        >
          キャンセル
        </button>
      </div>
    </form>
  );
}
