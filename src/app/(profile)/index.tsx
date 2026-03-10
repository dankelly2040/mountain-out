import { useState, useEffect, useCallback } from "react";
import {
  ScrollView,
  View,
  Text,
  Pressable,
  useWindowDimensions,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Image } from "expo-image";
import { Link } from "expo-router";
import * as AC from "@bacons/apple-colors";
import { useAuth } from "@/contexts/auth-context";
import {
  fetchUserPhotos,
  getPhotoPublicUrl,
  type FeedPhoto,
} from "@/data/supabase-queries";
import { getViewpoints } from "@/data/visibility";

function StatPill({
  value,
  label,
}: {
  value: number | string;
  label: string;
}) {
  return (
    <View style={{ alignItems: "center", flex: 1 }}>
      <Text
        style={{
          color: AC.label as any,
          fontSize: 22,
          fontWeight: "700",
          fontVariant: ["tabular-nums"],
        }}
      >
        {value}
      </Text>
      <Text
        style={{
          color: AC.secondaryLabel as any,
          fontSize: 12,
          marginTop: 2,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function ProfileScreen() {
  const { profile, user, signOut } = useAuth();
  const { width } = useWindowDimensions();
  const gap = 3;
  const columns = 3;
  const photoSize = (width - gap * (columns - 1)) / columns;

  const [photos, setPhotos] = useState<FeedPhoto[]>([]);
  const [loadingPhotos, setLoadingPhotos] = useState(true);

  const loadPhotos = useCallback(async () => {
    if (!user) return;
    try {
      const data = await fetchUserPhotos(user.id);
      setPhotos(data);
    } catch {
      // silently fail
    }
    setLoadingPhotos(false);
  }, [user]);

  useEffect(() => {
    loadPhotos();
  }, [loadPhotos]);

  const handleSignOut = useCallback(async () => {
    Alert.alert("Sign out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: () => signOut(),
      },
    ]);
  }, [signOut]);

  if (!profile) {
    return (
      <View
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const viewpoints = getViewpoints();
  const favoriteViewpoint = profile.favorite_viewpoint_id
    ? viewpoints.find((v) => v.id === profile.favorite_viewpoint_id)
    : null;

  const totalSummits = photos.reduce((sum, p) => sum + p.summit_count, 0);

  const joinedDate = new Date(profile.created_at).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 48 }}
    >
      {/* Profile header */}
      <View
        style={{
          alignItems: "center",
          paddingHorizontal: 24,
          paddingTop: 24,
          paddingBottom: 20,
          gap: 12,
        }}
      >
        {/* Avatar */}
        {profile.avatar_url ? (
          <Image
            source={{ uri: getPhotoPublicUrl(profile.avatar_url) }}
            style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              boxShadow: "0px 4px 16px rgba(0,0,0,0.15)",
            }}
            contentFit="cover"
          />
        ) : (
          <View
            style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              backgroundColor: AC.systemBlue as any,
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0px 4px 16px rgba(0,0,0,0.15)",
            }}
          >
            <Text style={{ color: "white", fontSize: 36, fontWeight: "700" }}>
              {profile.display_name.charAt(0)}
            </Text>
          </View>
        )}

        {/* Name */}
        <View style={{ alignItems: "center", gap: 4 }}>
          <Text
            style={{
              color: AC.label as any,
              fontSize: 22,
              fontWeight: "700",
            }}
          >
            {profile.display_name}
          </Text>
          {profile.bio && (
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
              {profile.bio}
            </Text>
          )}
          <Text
            style={{
              color: AC.tertiaryLabel as any,
              fontSize: 13,
              marginTop: 2,
            }}
          >
            Joined {joinedDate}
          </Text>
        </View>

        {/* Edit profile button */}
        <Pressable
          style={({ pressed }) => ({
            paddingHorizontal: 20,
            paddingVertical: 8,
            borderRadius: 20,
            borderCurve: "continuous",
            backgroundColor: AC.secondarySystemBackground as any,
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Text
            style={{
              color: AC.label as any,
              fontSize: 15,
              fontWeight: "600",
            }}
          >
            Edit Profile
          </Text>
        </Pressable>
      </View>

      {/* Stats */}
      <View
        style={{
          flexDirection: "row",
          marginHorizontal: 16,
          backgroundColor: AC.secondarySystemBackground as any,
          borderRadius: 16,
          borderCurve: "continuous",
          padding: 16,
          marginBottom: 24,
        }}
      >
        <StatPill value={photos.length} label="Photos" />
        <View
          style={{
            width: 1,
            backgroundColor: AC.separator as any,
            marginVertical: 4,
          }}
        />
        <StatPill value={totalSummits} label="Summits" />
      </View>

      {/* My Photos section header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          marginBottom: 8,
        }}
      >
        <Text
          style={{ color: AC.label as any, fontSize: 17, fontWeight: "600" }}
        >
          My Photos
        </Text>
      </View>

      {/* Photo grid */}
      {loadingPhotos ? (
        <ActivityIndicator style={{ marginTop: 20 }} />
      ) : photos.length === 0 ? (
        <View style={{ alignItems: "center", paddingVertical: 24 }}>
          <Text
            style={{
              color: AC.secondaryLabel as any,
              fontSize: 15,
            }}
          >
            No photos yet
          </Text>
        </View>
      ) : (
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap,
          }}
        >
          {photos.slice(0, 6).map((photo) => (
            <Link key={photo.id} href={`/photo/${photo.id}`} asChild>
              <Link.Trigger>
                <Pressable
                  style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
                >
                  <Link.AppleZoom>
                    <Image
                      source={{
                        uri: getPhotoPublicUrl(photo.thumbnail_path),
                      }}
                      style={{ width: photoSize, height: photoSize }}
                      contentFit="cover"
                      transition={150}
                    />
                  </Link.AppleZoom>
                </Pressable>
              </Link.Trigger>
            </Link>
          ))}
        </View>
      )}

      {/* Favorite viewpoint */}
      {favoriteViewpoint && (
        <View style={{ marginHorizontal: 16, marginTop: 24, gap: 8 }}>
          <Text
            style={{
              color: AC.label as any,
              fontSize: 17,
              fontWeight: "600",
            }}
          >
            Favorite Viewpoint
          </Text>
          <Link href={`/viewpoint/${favoriteViewpoint.id}`} asChild>
            <Link.Trigger withAppleZoom>
              <Pressable
                style={({ pressed }) => ({
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                  backgroundColor: AC.secondarySystemBackground as any,
                  borderRadius: 14,
                  borderCurve: "continuous",
                  padding: 12,
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <Text style={{ fontSize: 28 }}>{"\u26F0\uFE0F"}</Text>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      color: AC.label as any,
                      fontSize: 16,
                      fontWeight: "600",
                    }}
                  >
                    {favoriteViewpoint.name}
                  </Text>
                  <Text
                    style={{
                      color: AC.secondaryLabel as any,
                      fontSize: 13,
                    }}
                  >
                    {favoriteViewpoint.neighborhood}
                  </Text>
                </View>
                <Image
                  source="sf:chevron.right"
                  style={{
                    width: 8,
                    height: 13,
                    tintColor: AC.tertiaryLabel as any,
                  }}
                  contentFit="contain"
                />
              </Pressable>
            </Link.Trigger>
          </Link>
        </View>
      )}

      {/* Settings section */}
      <View style={{ marginHorizontal: 16, marginTop: 24, gap: 8 }}>
        <Text
          style={{ color: AC.label as any, fontSize: 17, fontWeight: "600" }}
        >
          Settings
        </Text>
        <View
          style={{
            backgroundColor: AC.secondarySystemBackground as any,
            borderRadius: 14,
            borderCurve: "continuous",
            overflow: "hidden",
          }}
        >
          {[
            {
              icon: "\uD83D\uDD14",
              label: "Morning Notifications",
              value: "Off",
            },
            {
              icon: "\uD83D\uDCCD",
              label: "Default Neighborhood",
              value: "Queen Anne",
            },
            { icon: "\u2B50", label: "Summit Pass", value: "Upgrade" },
          ].map((item, i, arr) => (
            <Pressable
              key={item.label}
              style={({ pressed }) => ({
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 14,
                paddingVertical: 13,
                gap: 12,
                opacity: pressed ? 0.6 : 1,
                borderBottomWidth: i < arr.length - 1 ? 0.5 : 0,
                borderBottomColor: AC.separator as any,
              })}
            >
              <Text
                style={{ fontSize: 18, width: 24, textAlign: "center" }}
              >
                {item.icon}
              </Text>
              <Text
                style={{ color: AC.label as any, fontSize: 16, flex: 1 }}
              >
                {item.label}
              </Text>
              <Text
                style={{ color: AC.secondaryLabel as any, fontSize: 14 }}
              >
                {item.value}
              </Text>
              <Image
                source="sf:chevron.right"
                style={{
                  width: 8,
                  height: 13,
                  tintColor: AC.tertiaryLabel as any,
                }}
                contentFit="contain"
              />
            </Pressable>
          ))}
        </View>
      </View>

      {/* Sign out */}
      <View style={{ marginHorizontal: 16, marginTop: 24 }}>
        <Pressable
          onPress={handleSignOut}
          style={({ pressed }) => ({
            backgroundColor: AC.secondarySystemBackground as any,
            borderRadius: 14,
            borderCurve: "continuous",
            paddingVertical: 14,
            alignItems: "center",
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Text
            style={{
              color: AC.systemRed as any,
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Sign Out
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
