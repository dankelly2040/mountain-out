import { useState, useEffect, useCallback } from "react";
import {
  ScrollView,
  View,
  Text,
  RefreshControl,
  Pressable,
  ActivityIndicator,
} from "react-native";
import * as AC from "@bacons/apple-colors";
import { useRouter } from "expo-router";
import { fetchPhotos, type FeedPhoto } from "@/data/supabase-queries";
import PhotoCard from "@/components/photo-card";

export default function FeedScreen() {
  const router = useRouter();
  const [photos, setPhotos] = useState<FeedPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadPhotos = useCallback(async () => {
    try {
      const data = await fetchPhotos();
      setPhotos(data);
    } catch {
      // silently fail, keep existing photos
    }
  }, []);

  useEffect(() => {
    loadPhotos().finally(() => setLoading(false));
  }, [loadPhotos]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadPhotos();
    setRefreshing(false);
  }, [loadPhotos]);

  if (loading) {
    return (
      <View
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Stats banner */}
      <View
        style={{
          backgroundColor: AC.secondarySystemBackground as any,
          borderRadius: 14,
          borderCurve: "continuous",
          padding: 14,
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Text style={{ fontSize: 24 }}>{"\u26F0\uFE0F"}</Text>
        <View style={{ flex: 1 }}>
          <Text
            style={{ color: AC.label as any, fontSize: 15, fontWeight: "600" }}
          >
            {photos.filter((p) => p.is_visible_in_photo).length} sightings
            today
          </Text>
          <Text style={{ color: AC.secondaryLabel as any, fontSize: 13 }}>
            Tap a photo to see more details
          </Text>
        </View>

        {/* Post button */}
        <Pressable
          onPress={() => router.push("/(feed)/post")}
          style={({ pressed }) => ({
            backgroundColor: AC.systemBlue as any,
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 20,
            borderCurve: "continuous",
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Text style={{ color: "white", fontSize: 14, fontWeight: "600" }}>
            Post
          </Text>
        </Pressable>
      </View>

      {photos.length === 0 ? (
        <View style={{ alignItems: "center", paddingTop: 40, gap: 8 }}>
          <Text style={{ fontSize: 40 }}>{"\uD83D\uDCF7"}</Text>
          <Text
            style={{
              color: AC.secondaryLabel as any,
              fontSize: 16,
              textAlign: "center",
            }}
          >
            No photos yet. Be the first to post!
          </Text>
        </View>
      ) : (
        photos.map((photo) => <PhotoCard key={photo.id} photo={photo} />)
      )}
    </ScrollView>
  );
}
