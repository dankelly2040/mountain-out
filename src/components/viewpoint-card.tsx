import { View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import * as AC from "@bacons/apple-colors";
import { Link } from "expo-router";
import type { Viewpoint } from "@/data/visibility";

export default function ViewpointCard({ viewpoint }: { viewpoint: Viewpoint }) {
  return (
    <Link href={`/viewpoint/${viewpoint.id}`} asChild>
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
              source={{ uri: viewpoint.image_url }}
              style={{ width: "100%", height: 160 }}
              contentFit="cover"
              transition={200}
            />
          </Link.AppleZoom>
          <View style={{ padding: 12, gap: 4 }}>
            <Text
              style={{
                color: AC.label as any,
                fontSize: 17,
                fontWeight: "600",
              }}
            >
              {viewpoint.name}
            </Text>
            <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
              {viewpoint.neighborhood}
            </Text>
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginTop: 4,
              }}
            >
              {viewpoint.best_time_of_day && (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                  <Text style={{ fontSize: 12 }}>{"\u2600\uFE0F"}</Text>
                  <Text style={{ color: AC.tertiaryLabel as any, fontSize: 12 }}>
                    {viewpoint.best_time_of_day}
                  </Text>
                </View>
              )}
              {viewpoint.has_parking && (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                  <Text style={{ fontSize: 12 }}>{"\uD83C\uDD7F\uFE0F"}</Text>
                  <Text style={{ color: AC.tertiaryLabel as any, fontSize: 12 }}>
                    Parking
                  </Text>
                </View>
              )}
              {viewpoint.is_accessible && (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                  <Text style={{ fontSize: 12 }}>{"\u267F"}</Text>
                  <Text style={{ color: AC.tertiaryLabel as any, fontSize: 12 }}>
                    Accessible
                  </Text>
                </View>
              )}
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <Text style={{ fontSize: 12 }}>{"\uD83D\uDCF7"}</Text>
                <Text
                  style={{
                    color: AC.tertiaryLabel as any,
                    fontSize: 12,
                    fontVariant: ["tabular-nums"],
                  }}
                >
                  {viewpoint.photo_count}
                </Text>
              </View>
            </View>
          </View>
        </Pressable>
      </Link.Trigger>
    </Link>
  );
}
