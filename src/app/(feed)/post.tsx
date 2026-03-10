import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import * as AC from "@bacons/apple-colors";
import { useRouter } from "expo-router";
import { Stack } from "expo-router";
import { useAuth } from "@/contexts/auth-context";
import { uploadPhoto } from "@/data/supabase-queries";
import { NEIGHBORHOODS, getViewpoints } from "@/data/visibility";

export default function PostScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const viewpoints = getViewpoints();

  const [imageUri, setImageUri] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [neighborhood, setNeighborhood] = useState<string | null>(null);
  const [viewpointId, setViewpointId] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [uploading, setUploading] = useState(false);

  async function pickImage(useCamera: boolean) {
    const options: ImagePicker.ImagePickerOptions = {
      mediaTypes: ["images"],
      quality: 0.8,
      allowsEditing: true,
      aspect: [4, 3],
    };

    const result = useCamera
      ? await ImagePicker.launchCameraAsync(options)
      : await ImagePicker.launchImageLibraryAsync(options);

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  }

  async function handlePost() {
    if (!imageUri || !user) return;

    setUploading(true);
    try {
      await uploadPhoto({
        userId: user.id,
        imageUri,
        caption: caption.trim() || undefined,
        neighborhood: neighborhood || undefined,
        viewpointId: viewpointId || undefined,
        isVisibleInPhoto: isVisible,
      });
      router.back();
    } catch (e: any) {
      Alert.alert("Upload failed", e.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: "New Post",
          headerLeft: () => (
            <Pressable onPress={() => router.back()}>
              <Text
                style={{ color: AC.systemBlue as any, fontSize: 17 }}
              >
                Cancel
              </Text>
            </Pressable>
          ),
          headerRight: () => (
            <Pressable
              onPress={handlePost}
              disabled={!imageUri || uploading}
            >
              {uploading ? (
                <ActivityIndicator size="small" />
              ) : (
                <Text
                  style={{
                    color: imageUri
                      ? (AC.systemBlue as any)
                      : (AC.tertiaryLabel as any),
                    fontSize: 17,
                    fontWeight: "600",
                  }}
                >
                  Post
                </Text>
              )}
            </Pressable>
          ),
        }}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={100}
      >
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}
        >
          {/* Image picker */}
          {imageUri ? (
            <Pressable onPress={() => setImageUri(null)}>
              <Image
                source={{ uri: imageUri }}
                style={{
                  width: "100%",
                  height: 250,
                  borderRadius: 14,
                  borderCurve: "continuous",
                }}
                contentFit="cover"
              />
              <View
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  backgroundColor: "rgba(0,0,0,0.5)",
                  borderRadius: 12,
                  width: 24,
                  height: 24,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: "white", fontSize: 14, fontWeight: "700" }}>
                  {"\u2715"}
                </Text>
              </View>
            </Pressable>
          ) : (
            <View style={{ flexDirection: "row", gap: 12 }}>
              <Pressable
                onPress={() => pickImage(true)}
                style={({ pressed }) => ({
                  flex: 1,
                  backgroundColor: AC.secondarySystemBackground as any,
                  borderRadius: 14,
                  borderCurve: "continuous",
                  padding: 24,
                  alignItems: "center",
                  gap: 8,
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <Text style={{ fontSize: 32 }}>{"\uD83D\uDCF7"}</Text>
                <Text
                  style={{
                    color: AC.label as any,
                    fontSize: 15,
                    fontWeight: "600",
                  }}
                >
                  Camera
                </Text>
              </Pressable>
              <Pressable
                onPress={() => pickImage(false)}
                style={({ pressed }) => ({
                  flex: 1,
                  backgroundColor: AC.secondarySystemBackground as any,
                  borderRadius: 14,
                  borderCurve: "continuous",
                  padding: 24,
                  alignItems: "center",
                  gap: 8,
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <Text style={{ fontSize: 32 }}>{"\uD83D\uDDBC\uFE0F"}</Text>
                <Text
                  style={{
                    color: AC.label as any,
                    fontSize: 15,
                    fontWeight: "600",
                  }}
                >
                  Gallery
                </Text>
              </Pressable>
            </View>
          )}

          {/* Caption */}
          <TextInput
            placeholder="Write a caption..."
            placeholderTextColor={AC.tertiaryLabel as any}
            value={caption}
            onChangeText={setCaption}
            multiline
            style={{
              backgroundColor: AC.secondarySystemBackground as any,
              color: AC.label as any,
              borderRadius: 14,
              borderCurve: "continuous",
              paddingHorizontal: 16,
              paddingVertical: 14,
              fontSize: 16,
              minHeight: 80,
              textAlignVertical: "top",
            }}
          />

          {/* Mountain visible toggle */}
          <Pressable
            onPress={() => setIsVisible(!isVisible)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: AC.secondarySystemBackground as any,
              borderRadius: 14,
              borderCurve: "continuous",
              padding: 14,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <Text style={{ fontSize: 20 }}>
                {isVisible ? "\u26F0\uFE0F" : "\u2601\uFE0F"}
              </Text>
              <Text
                style={{
                  color: AC.label as any,
                  fontSize: 16,
                  fontWeight: "500",
                }}
              >
                Mountain visible?
              </Text>
            </View>
            <View
              style={{
                backgroundColor: isVisible
                  ? (AC.systemGreen as any)
                  : (AC.systemGray as any),
                paddingHorizontal: 12,
                paddingVertical: 4,
                borderRadius: 10,
                borderCurve: "continuous",
              }}
            >
              <Text
                style={{ color: "white", fontSize: 13, fontWeight: "600" }}
              >
                {isVisible ? "Yes" : "No"}
              </Text>
            </View>
          </Pressable>

          {/* Neighborhood picker */}
          <View style={{ gap: 8 }}>
            <Text
              style={{
                color: AC.label as any,
                fontSize: 15,
                fontWeight: "600",
                paddingHorizontal: 4,
              }}
            >
              Neighborhood
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {NEIGHBORHOODS.map((n) => (
                <Pressable
                  key={n}
                  onPress={() =>
                    setNeighborhood(neighborhood === n ? null : n)
                  }
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    borderRadius: 20,
                    borderCurve: "continuous",
                    backgroundColor:
                      neighborhood === n
                        ? (AC.systemBlue as any)
                        : (AC.tertiarySystemFill as any),
                  }}
                >
                  <Text
                    style={{
                      color:
                        neighborhood === n
                          ? "white"
                          : (AC.label as any),
                      fontSize: 14,
                      fontWeight: "500",
                    }}
                  >
                    {n}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Viewpoint picker */}
          <View style={{ gap: 8 }}>
            <Text
              style={{
                color: AC.label as any,
                fontSize: 15,
                fontWeight: "600",
                paddingHorizontal: 4,
              }}
            >
              Viewpoint (optional)
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {viewpoints.map((v) => (
                <Pressable
                  key={v.id}
                  onPress={() =>
                    setViewpointId(viewpointId === v.id ? null : v.id)
                  }
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    borderRadius: 20,
                    borderCurve: "continuous",
                    backgroundColor:
                      viewpointId === v.id
                        ? (AC.systemBlue as any)
                        : (AC.tertiarySystemFill as any),
                  }}
                >
                  <Text
                    style={{
                      color:
                        viewpointId === v.id
                          ? "white"
                          : (AC.label as any),
                      fontSize: 14,
                      fontWeight: "500",
                    }}
                  >
                    {v.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}
