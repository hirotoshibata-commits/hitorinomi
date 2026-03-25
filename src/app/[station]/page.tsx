import { supabase } from "@/lib/supabase";
import type { Post } from "@/lib/supabase";
import type { Metadata } from "next";
import PostForm from "./post-form";

type Props = {
  params: Promise<{ station: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { station } = await params;
  const stationName = decodeURIComponent(station);
  return {
    title: `${stationName}駅の1人飲み - ひとり飲みポスト`,
    description: `${stationName}駅周辺で「1人飲みしてよかった」お店の投稿一覧。実際に1人で行った人のリアルな声。`,
  };
}

export default async function StationPage({ params }: Props) {
  const { station } = await params;
  const stationName = decodeURIComponent(station);

  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .eq("station_name", stationName)
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">{stationName}駅</h1>
      <p className="text-sm text-[var(--color-warm-600)] mb-8">
        1人飲みしてよかったお店
      </p>

      {/* Post Form */}
      <PostForm stationName={stationName} />

      {/* Posts */}
      <div className="mt-8 space-y-4">
        {posts && posts.length > 0 ? (
          posts.map((post: Post) => (
            <article
              key={post.id}
              className="p-5 rounded-xl bg-white border border-[var(--color-warm-200)]"
            >
              <h3 className="font-bold text-lg mb-2">{post.shop_name}</h3>
              <p className="text-[var(--color-warm-700)] leading-relaxed whitespace-pre-wrap">
                {post.reason}
              </p>
              <time className="block mt-3 text-xs text-[var(--color-warm-400)]">
                {new Date(post.created_at).toLocaleDateString("ja-JP")}
              </time>
            </article>
          ))
        ) : (
          <div className="text-center py-12 text-[var(--color-warm-500)]">
            <p className="mb-2">まだ投稿がありません</p>
            <p className="text-sm">
              {stationName}駅で1人飲みしてよかったお店、教えてください。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
