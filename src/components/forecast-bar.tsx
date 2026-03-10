import { View, Text, ScrollView } from "react-native";
import * as AC from "@bacons/apple-colors";
import type { HourlyForecast } from "@/data/visibility";

function barColor(score: number): string {
  if (score >= 90) return AC.systemGreen as unknown as string;
  if (score >= 70) return AC.systemYellow as unknown as string;
  if (score >= 40) return AC.systemOrange as unknown as string;
  return AC.systemRed as unknown as string;
}

export default function ForecastBar({ data }: { data: HourlyForecast[] }) {
  const maxScore = 100;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 6, paddingHorizontal: 16 }}
    >
      {data.slice(0, 24).map((item, i) => (
        <View key={i} style={{ alignItems: "center", width: 36 }}>
          <Text
            style={{
              color: AC.secondaryLabel as any,
              fontSize: 10,
              marginBottom: 4,
            }}
          >
            {item.temp_f}°
          </Text>
          <View
            style={{
              width: 24,
              height: 80,
              borderRadius: 12,
              backgroundColor: AC.tertiarySystemFill as any,
              borderCurve: "continuous",
              justifyContent: "flex-end",
              overflow: "hidden",
            }}
          >
            <View
              style={{
                width: 24,
                height: (item.score / maxScore) * 80,
                borderRadius: 12,
                borderCurve: "continuous",
                backgroundColor: barColor(item.score),
              }}
            />
          </View>
          <Text
            style={{
              color: AC.secondaryLabel as any,
              fontSize: 10,
              marginTop: 4,
            }}
          >
            {i === 0 ? "Now" : item.hour}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}
