import { View, Text, ScrollView } from "react-native";
import * as AC from "@bacons/apple-colors";
import Animated, {
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";
import {
  getCurrentReading,
  getHourlyForecast,
  visibilityHelpers,
} from "@/data/visibility";
import ConditionsRow from "@/components/conditions-row";
import ForecastBar from "@/components/forecast-bar";

function scoreColor(score: number): string {
  if (score >= 90) return AC.systemGreen as unknown as string;
  if (score >= 70) return AC.systemYellow as unknown as string;
  if (score >= 40) return AC.systemOrange as unknown as string;
  return AC.systemRed as unknown as string;
}

export default function HomeScreen() {
  const reading = getCurrentReading();
  const forecast = getHourlyForecast();
  const answer = visibilityHelpers.answerText(reading.visibility_label);
  const labelText = visibilityHelpers.labelText(reading.visibility_label);

  const conditions = [
    { label: "Temp", value: `${Math.round(reading.temperature_f)}°F`, icon: "\uD83C\uDF21\uFE0F" },
    { label: "Clouds", value: `${reading.cloud_cover_low}%`, icon: "\u2601\uFE0F" },
    { label: "Wind", value: `${reading.wind_speed_mph} mph`, icon: "\uD83D\uDCA8" },
    { label: "Humidity", value: `${reading.humidity}%`, icon: "\uD83D\uDCA7" },
  ];

  // Find best upcoming window
  const bestHour = forecast.find((h, i) => i > 0 && h.score >= 70);
  const forecastNote = bestHour
    ? `Looks good around ${bestHour.hour}`
    : "No clear windows in the next 24h";

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* Hero Answer */}
      <Animated.View
        entering={FadeInDown.duration(600).springify()}
        style={{
          alignItems: "center",
          paddingTop: 24,
          paddingBottom: 16,
          gap: 8,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: AC.secondaryLabel as any,
            fontWeight: "500",
          }}
        >
          Is the mountain out?
        </Text>
        <Text
          selectable
          style={{
            fontSize: 96,
            fontWeight: "900",
            color: scoreColor(reading.visibility_score),
            letterSpacing: -2,
          }}
        >
          {answer}
        </Text>
        <Text
          style={{
            fontSize: 17,
            color: AC.secondaryLabel as any,
            fontWeight: "500",
          }}
        >
          {labelText}
        </Text>

        {/* Score ring */}
        <View
          style={{
            marginTop: 8,
            width: 80,
            height: 80,
            borderRadius: 40,
            borderWidth: 6,
            borderColor: scoreColor(reading.visibility_score),
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            selectable
            style={{
              fontSize: 24,
              fontWeight: "800",
              color: AC.label as any,
              fontVariant: ["tabular-nums"],
            }}
          >
            {reading.visibility_score}
          </Text>
        </View>

        <Text
          style={{
            fontSize: 13,
            color: AC.tertiaryLabel as any,
            marginTop: 4,
          }}
        >
          {reading.community_confirmations} community sightings today
        </Text>
      </Animated.View>

      {/* Conditions */}
      <Animated.View entering={FadeInUp.delay(200).duration(500)}>
        <Text
          style={{
            fontSize: 13,
            fontWeight: "600",
            color: AC.secondaryLabel as any,
            textTransform: "uppercase",
            letterSpacing: 0.5,
            paddingHorizontal: 16,
            marginBottom: 8,
            marginTop: 16,
          }}
        >
          Current Conditions
        </Text>
        <ConditionsRow items={conditions} />
      </Animated.View>

      {/* Forecast */}
      <Animated.View entering={FadeInUp.delay(400).duration(500)}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 16,
            marginTop: 28,
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: AC.secondaryLabel as any,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            24-Hour Forecast
          </Text>
          <Text
            style={{
              fontSize: 13,
              color: AC.systemBlue as any,
            }}
          >
            {forecastNote}
          </Text>
        </View>
        <ForecastBar data={forecast} />
      </Animated.View>

      {/* Visibility details */}
      <Animated.View entering={FadeInUp.delay(600).duration(500)}>
        <Text
          style={{
            fontSize: 13,
            fontWeight: "600",
            color: AC.secondaryLabel as any,
            textTransform: "uppercase",
            letterSpacing: 0.5,
            paddingHorizontal: 16,
            marginTop: 28,
            marginBottom: 8,
          }}
        >
          Visibility Details
        </Text>
        <View style={{ paddingHorizontal: 16, gap: 8 }}>
          <DetailRow
            label="Visibility"
            value={`${reading.meteorological_visibility_miles} miles`}
          />
          <DetailRow
            label="Low clouds"
            value={`${reading.cloud_cover_low}%`}
          />
          <DetailRow
            label="Mid clouds"
            value={`${reading.cloud_cover_mid}%`}
          />
          <DetailRow
            label="High clouds"
            value={`${reading.cloud_cover_high}%`}
          />
          <DetailRow
            label="Precipitation"
            value={
              reading.precipitation_mm > 0
                ? `${reading.precipitation_mm}mm`
                : "None"
            }
          />
        </View>
      </Animated.View>
    </ScrollView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: AC.secondarySystemBackground as any,
        borderRadius: 12,
        borderCurve: "continuous",
        paddingHorizontal: 14,
        paddingVertical: 12,
      }}
    >
      <Text style={{ color: AC.secondaryLabel as any, fontSize: 15 }}>
        {label}
      </Text>
      <Text
        selectable
        style={{
          color: AC.label as any,
          fontSize: 15,
          fontWeight: "600",
          fontVariant: ["tabular-nums"],
        }}
      >
        {value}
      </Text>
    </View>
  );
}
