import {
  getCurrentReading,
  getHourlyForecast,
  visibilityHelpers,
} from "./visibility";

export async function updateWidgetTimeline() {
  const { default: MountainOutWidget } = await import("@/widgets/mountain-out");

  const reading = getCurrentReading();
  const forecast = getHourlyForecast();

  // Find the next significant change in visibility
  const currentlyVisible = reading.is_visible;
  const nextChange = forecast.find(
    (h) => (h.score >= 70) !== currentlyVisible
  );
  const forecastText = nextChange
    ? currentlyVisible
      ? `Clouds rolling in around ${nextChange.hour}`
      : `Clearing up around ${nextChange.hour}`
    : currentlyVisible
    ? "Clear skies ahead"
    : "Overcast for now";

  const now = new Date();
  const thirtyMinLater = new Date(now.getTime() + 30 * 60 * 1000);

  MountainOutWidget.updateTimeline([
    {
      date: now,
      props: {
        isVisible: reading.is_visible,
        answer: visibilityHelpers.answerText(reading.visibility_label),
        subtitle: visibilityHelpers.labelText(reading.visibility_label),
        score: reading.visibility_score,
        tempF: Math.round(reading.temperature_f),
        cloudCover: reading.cloud_cover_low,
        lastSighting: `${reading.community_confirmations} sightings today`,
        forecast: forecastText,
      },
    },
    {
      date: thirtyMinLater,
      props: {
        isVisible: reading.is_visible,
        answer: visibilityHelpers.answerText(reading.visibility_label),
        subtitle: visibilityHelpers.labelText(reading.visibility_label),
        score: reading.visibility_score,
        tempF: Math.round(reading.temperature_f),
        cloudCover: reading.cloud_cover_low,
        lastSighting: `${reading.community_confirmations} sightings today`,
        forecast: forecastText,
      },
    },
  ]);
}
