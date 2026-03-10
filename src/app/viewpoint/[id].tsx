import { View, Text, ScrollView } from "react-native";
import { Image } from "expo-image";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import * as AC from "@bacons/apple-colors";
import { getViewpoints } from "@/data/visibility";

export default function ViewpointDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const viewpoints = getViewpoints();
  const vp = viewpoints.find((v) => v.id === id);

  if (!vp) {
    return (
      <>
        <Stack.Screen options={{ title: "Viewpoint" }} />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: AC.secondaryLabel as any, fontSize: 17 }}>
            Viewpoint not found
          </Text>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: vp.name }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <Link.AppleZoomTarget>
          <Image
            source={{ uri: vp.image_url }}
            style={{ width: "100%", height: 280 }}
            contentFit="cover"
            transition={300}
          />
        </Link.AppleZoomTarget>

        <View style={{ padding: 16, gap: 16 }}>
          {/* Header */}
          <View>
            <Text
              style={{
                color: AC.secondaryLabel as any,
                fontSize: 14,
              }}
            >
              {vp.neighborhood}
            </Text>
          </View>

          {/* Description */}
          <Text
            selectable
            style={{
              color: AC.label as any,
              fontSize: 16,
              lineHeight: 24,
            }}
          >
            {vp.description}
          </Text>

          {/* Quick info */}
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            {vp.best_time_of_day && (
              <InfoChip icon={"\u2600\uFE0F"} label={vp.best_time_of_day} />
            )}
            {vp.has_parking && (
              <InfoChip icon={"\uD83C\uDD7F\uFE0F"} label="Parking available" />
            )}
            {vp.is_accessible && (
              <InfoChip icon={"\u267F"} label="Accessible" />
            )}
            <InfoChip
              icon={"\uD83D\uDCF7"}
              label={`${vp.photo_count} community photos`}
            />
          </View>

          {/* Tips */}
          {vp.tips && (
            <View
              style={{
                backgroundColor: AC.secondarySystemBackground as any,
                borderRadius: 14,
                borderCurve: "continuous",
                padding: 14,
                gap: 6,
              }}
            >
              <Text
                style={{
                  color: AC.secondaryLabel as any,
                  fontSize: 13,
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Tips
              </Text>
              <Text
                selectable
                style={{
                  color: AC.label as any,
                  fontSize: 15,
                  lineHeight: 22,
                }}
              >
                {vp.tips}
              </Text>
            </View>
          )}

          {/* Coordinates */}
          <View
            style={{
              backgroundColor: AC.secondarySystemBackground as any,
              borderRadius: 14,
              borderCurve: "continuous",
              padding: 14,
              gap: 10,
            }}
          >
            <Text
              style={{
                color: AC.secondaryLabel as any,
                fontSize: 13,
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Location
            </Text>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                Latitude
              </Text>
              <Text
                selectable
                style={{
                  color: AC.label as any,
                  fontSize: 14,
                  fontWeight: "500",
                  fontVariant: ["tabular-nums"],
                }}
              >
                {vp.latitude.toFixed(4)}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: AC.secondaryLabel as any, fontSize: 14 }}>
                Longitude
              </Text>
              <Text
                selectable
                style={{
                  color: AC.label as any,
                  fontSize: 14,
                  fontWeight: "500",
                  fontVariant: ["tabular-nums"],
                }}
              >
                {vp.longitude.toFixed(4)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

function InfoChip({ icon, label }: { icon: string; label: string }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: AC.tertiarySystemFill as any,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        borderCurve: "continuous",
      }}
    >
      <Text style={{ fontSize: 13 }}>{icon}</Text>
      <Text style={{ color: AC.label as any, fontSize: 13 }}>{label}</Text>
    </View>
  );
}
