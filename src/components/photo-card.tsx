import { View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import * as AC from "@bacons/apple-colors";
import { Link } from "expo-router";
import type { FeedPhoto } from "@/data/supabase-queries";
import { getPhotoPublicUrl } from "@/data/supabase-queries";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function PhotoCard({ photo }: { photo: FeedPhoto }) {
  const imageUrl = getPhotoPublicUrl(photo.image_path);

  return (
    <Link href={`/photo/${photo.id}`} asChild>
      <Link.Trigger>
        <Pressable
          style={({ pressed }) => ({
            borderRadius: 16,
            borderCurve: "continuous",
            overflow: "hidden",
            backgroundColor: AC.secondarySystemBackground as any,
            boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
            opacity: pressed ? 0.92 : 1,
          })}
        >
          <Link.AppleZoom>
            <Image
              source={{ uri: imageUrl }}
              style={{ width: "100%", height: 200 }}
              contentFit="cover"
              transition={200}
            />
          </Link.AppleZoom>
          <View style={{ padding: 12, gap: 6 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {photo.avatar_url ? (
                  <Image
                    source={{ uri: getPhotoPublicUrl(photo.avatar_url) }}
                    style={{ width: 24, height: 24, borderRadius: 12 }}
                    contentFit="cover"
                  />
                ) : (
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      backgroundColor: AC.systemBlue as any,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        color: "white",
                        fontSize: 11,
                        fontWeight: "600",
                      }}
                    >
                      {photo.display_name.charAt(0)}
                    </Text>
                  </View>
                )}
                <Text
                  style={{
                    color: AC.label as any,
                    fontSize: 14,
                    fontWeight: "600",
                  }}
                >
                  {photo.display_name}
                </Text>
              </View>
              <Text style={{ color: AC.secondaryLabel as any, fontSize: 12 }}>
                {timeAgo(photo.created_at)}
              </Text>
            </View>
            {photo.caption && (
              <Text style={{ color: AC.label as any, fontSize: 14 }}>
                {photo.caption}
              </Text>
            )}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {photo.neighborhood && (
                <Text
                  style={{
                    color: AC.secondaryLabel as any,
                    fontSize: 12,
                  }}
                >
                  {photo.neighborhood}
                </Text>
              )}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <Text style={{ fontSize: 14 }}>
                  {photo.is_visible_in_photo
                    ? "\u26F0\uFE0F"
                    : "\u2601\uFE0F"}
                </Text>
                <Text
                  style={{
                    color: AC.secondaryLabel as any,
                    fontSize: 13,
                    fontWeight: "500",
                    fontVariant: ["tabular-nums"],
                  }}
                >
                  {photo.summit_count}
                </Text>
              </View>
            </View>
          </View>
        </Pressable>
      </Link.Trigger>
    </Link>
  );
}
