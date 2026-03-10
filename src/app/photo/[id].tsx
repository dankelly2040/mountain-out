import { View, Text, ScrollView, Pressable, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import { Link, Stack } from "expo-router";
import { useLocalSearchParams } from "expo-router";
import * as AC from "@bacons/apple-colors";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/auth-context";
import {
  fetchPhotoById,
  checkSummit,
  toggleSummit,
  getPhotoPublicUrl,
  type FeedPhoto,
} from "@/data/supabase-queries";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function PhotoDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const [photo, setPhoto] = useState<FeedPhoto | null>(null);
  const [loading, setLoading] = useState(true);
  const [summited, setSummited] = useState(false);
  const [summitCount, setSummitCount] = useState(0);

  useEffect(() => {
    async function load() {
      const data = await fetchPhotoById(id);
      setPhoto(data);
      if (data) {
        setSummitCount(data.summit_count);
        if (user) {
          const isSummited = await checkSummit(data.id, user.id);
          setSummited(isSummited);
        }
      }
      setLoading(false);
    }
    load();
  }, [id, user]);

  async function handleToggleSummit() {
    if (!photo || !user) return;
    // Optimistic update
    const wasSummited = summited;
    setSummited(!wasSummited);
    setSummitCount((c) => c + (wasSummited ? -1 : 1));
    try {
      await toggleSummit(photo.id, user.id);
    } catch {
      // Revert on failure
      setSummited(wasSummited);
      setSummitCount((c) => c + (wasSummited ? 1 : -1));
    }
  }

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: "Photo" }} />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" />
        </View>
      </>
    );
  }

  if (!photo) {
    return (
      <>
        <Stack.Screen options={{ title: "Photo" }} />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: AC.secondaryLabel as any, fontSize: 17 }}>
            Photo not found
          </Text>
        </View>
      </>
    );
  }

  const imageUrl = getPhotoPublicUrl(photo.image_path);

  return (
    <>
      <Stack.Screen
        options={{
          title: photo.neighborhood || "Photo",
        }}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <Link.AppleZoomTarget>
          <Image
            source={{ uri: imageUrl }}
            style={{ width: "100%", height: 320 }}
            contentFit="cover"
            transition={300}
          />
        </Link.AppleZoomTarget>

        <View style={{ padding: 16, gap: 16 }}>
          {/* User info */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              {photo.avatar_url ? (
                <Image
                  source={{ uri: getPhotoPublicUrl(photo.avatar_url) }}
                  style={{ width: 36, height: 36, borderRadius: 18 }}
                  contentFit="cover"
                />
              ) : (
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: AC.systemBlue as any,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{ color: "white", fontSize: 15, fontWeight: "600" }}
                  >
                    {photo.display_name.charAt(0)}
                  </Text>
                </View>
              )}
              <View>
                <Text
                  style={{
                    color: AC.label as any,
                    fontSize: 16,
                    fontWeight: "600",
                  }}
                >
                  {photo.display_name}
                </Text>
                <Text
                  style={{ color: AC.secondaryLabel as any, fontSize: 13 }}
                >
                  {timeAgo(photo.created_at)}
                </Text>
              </View>
            </View>

            {/* Summit button */}
            <Pressable
              onPress={handleToggleSummit}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                backgroundColor: summited
                  ? (AC.systemBlue as any)
                  : (AC.tertiarySystemFill as any),
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 20,
                borderCurve: "continuous",
              }}
            >
              <Text style={{ fontSize: 16 }}>{"\u26F0\uFE0F"}</Text>
              <Text
                style={{
                  color: summited ? "white" : (AC.label as any),
                  fontSize: 14,
                  fontWeight: "600",
                  fontVariant: ["tabular-nums"],
                }}
              >
                {summitCount}
              </Text>
            </Pressable>
          </View>

          {/* Caption */}
          {photo.caption && (
            <Text
              selectable
              style={{ color: AC.label as any, fontSize: 16, lineHeight: 22 }}
            >
              {photo.caption}
            </Text>
          )}

          {/* Details */}
          <View
            style={{
              backgroundColor: AC.secondarySystemBackground as any,
              borderRadius: 14,
              borderCurve: "continuous",
              padding: 14,
              gap: 10,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                Visibility
              </Text>
              <Text
                style={{
                  color: photo.is_visible_in_photo
                    ? (AC.systemGreen as any)
                    : (AC.systemOrange as any),
                  fontSize: 14,
                  fontWeight: "600",
                }}
              >
                {photo.is_visible_in_photo
                  ? "Mountain visible"
                  : "Mountain hidden"}
              </Text>
            </View>
            {photo.neighborhood && (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text
                  style={{ color: AC.secondaryLabel as any, fontSize: 14 }}
                >
                  Neighborhood
                </Text>
                <Text
                  style={{
                    color: AC.label as any,
                    fontSize: 14,
                    fontWeight: "500",
                  }}
                >
                  {photo.neighborhood}
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </>
  );
}
