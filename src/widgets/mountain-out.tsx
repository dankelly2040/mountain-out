import { HStack, Text, VStack, Image, Spacer } from "@expo/ui/swift-ui";
import {
  background,
  containerRelativeFrame,
  font,
  foregroundStyle,
  frame,
  opacity,
  padding,
} from "@expo/ui/swift-ui/modifiers";
import { createWidget, type WidgetBase } from "expo-widgets";

type Props = {
  isVisible: boolean;
  answer: string;
  subtitle: string;
  score: number;
  tempF: number;
  cloudCover: number;
  lastSighting: string;
  forecast: string;
};

const MountainOutWidget = ({
  family,
  isVisible,
  answer,
  subtitle,
  score,
  tempF,
  cloudCover,
  lastSighting,
  forecast,
}: WidgetBase<Props>) => {
  "widget";

  const bgColor = isVisible ? "#1B6B3A" : "#4A5568";
  const accentColor = isVisible ? "#86EFAC" : "#A0AEC0";

  if (family === "systemSmall") {
    return (
      <VStack
        spacing={4}
        modifiers={[
          containerRelativeFrame({ axes: "both" }),
          padding({ all: 14 }),
          background(bgColor),
        ]}
      >
        <Image
          systemName="mountain.2.fill"
          size={28}
          color={accentColor}
        />
        <Text
          modifiers={[
            font({ size: 32, weight: "bold" }),
            foregroundStyle("white"),
          ]}
        >
          {answer}
        </Text>
        <Text
          modifiers={[
            font({ size: 12 }),
            foregroundStyle(accentColor),
          ]}
        >
          {subtitle}
        </Text>
        <Spacer />
        <Text
          modifiers={[
            font({ size: 11 }),
            opacity(0.7),
            foregroundStyle("white"),
          ]}
        >
          {tempF}\u00B0F
        </Text>
      </VStack>
    );
  }

  if (family === "systemMedium") {
    return (
      <HStack
        spacing={0}
        modifiers={[
          containerRelativeFrame({ axes: "both" }),
          background(bgColor),
        ]}
      >
        {/* Left side - answer */}
        <VStack
          spacing={4}
          modifiers={[
            frame({ maxWidth: 999 }),
            padding({ all: 14 }),
          ]}
        >
          <Image
            systemName="mountain.2.fill"
            size={24}
            color={accentColor}
          />
          <Text
            modifiers={[
              font({ size: 34, weight: "bold" }),
              foregroundStyle("white"),
            ]}
          >
            {answer}
          </Text>
          <Text
            modifiers={[
              font({ size: 12 }),
              foregroundStyle(accentColor),
            ]}
          >
            {subtitle}
          </Text>
          <Spacer />
          <Text
            modifiers={[
              font({ size: 11 }),
              opacity(0.7),
              foregroundStyle("white"),
            ]}
          >
            {lastSighting}
          </Text>
        </VStack>

        {/* Right side - conditions */}
        <VStack
          spacing={6}
          modifiers={[
            frame({ maxWidth: 999 }),
            padding({ all: 14 }),
            background(isVisible ? "#155D31" : "#3A4556"),
          ]}
        >
          <HStack spacing={4}>
            <Image
              systemName="thermometer.medium"
              size={14}
              color={accentColor}
            />
            <Text
              modifiers={[
                font({ size: 13 }),
                foregroundStyle("white"),
              ]}
            >
              {tempF}\u00B0F
            </Text>
          </HStack>
          <HStack spacing={4}>
            <Image
              systemName="cloud.fill"
              size={14}
              color={accentColor}
            />
            <Text
              modifiers={[
                font({ size: 13 }),
                foregroundStyle("white"),
              ]}
            >
              {cloudCover}% clouds
            </Text>
          </HStack>
          <HStack spacing={4}>
            <Image
              systemName="chart.bar.fill"
              size={14}
              color={accentColor}
            />
            <Text
              modifiers={[
                font({ size: 13 }),
                foregroundStyle("white"),
              ]}
            >
              Score: {score}
            </Text>
          </HStack>
          <Spacer />
          <Text
            modifiers={[
              font({ size: 11 }),
              opacity(0.8),
              foregroundStyle(accentColor),
            ]}
          >
            {forecast}
          </Text>
        </VStack>
      </HStack>
    );
  }

  // systemLarge
  return (
    <VStack
      spacing={8}
      modifiers={[
        containerRelativeFrame({ axes: "both" }),
        padding({ all: 16 }),
        background(bgColor),
      ]}
    >
      {/* Top: icon + answer */}
      <HStack spacing={8}>
        <Image
          systemName="mountain.2.fill"
          size={32}
          color={accentColor}
        />
        <VStack spacing={2}>
          <Text
            modifiers={[
              font({ size: 36, weight: "bold" }),
              foregroundStyle("white"),
            ]}
          >
            {answer}
          </Text>
          <Text
            modifiers={[
              font({ size: 14 }),
              foregroundStyle(accentColor),
            ]}
          >
            {subtitle}
          </Text>
        </VStack>
        <Spacer />
      </HStack>

      {/* Conditions row */}
      <HStack spacing={12} modifiers={[padding({ top: 4 })]}>
        <VStack spacing={2}>
          <Text
            modifiers={[
              font({ size: 11 }),
              opacity(0.7),
              foregroundStyle("white"),
            ]}
          >
            TEMP
          </Text>
          <Text
            modifiers={[
              font({ size: 18, weight: "semibold" }),
              foregroundStyle("white"),
            ]}
          >
            {tempF}\u00B0
          </Text>
        </VStack>
        <VStack spacing={2}>
          <Text
            modifiers={[
              font({ size: 11 }),
              opacity(0.7),
              foregroundStyle("white"),
            ]}
          >
            CLOUDS
          </Text>
          <Text
            modifiers={[
              font({ size: 18, weight: "semibold" }),
              foregroundStyle("white"),
            ]}
          >
            {cloudCover}%
          </Text>
        </VStack>
        <VStack spacing={2}>
          <Text
            modifiers={[
              font({ size: 11 }),
              opacity(0.7),
              foregroundStyle("white"),
            ]}
          >
            SCORE
          </Text>
          <Text
            modifiers={[
              font({ size: 18, weight: "semibold" }),
              foregroundStyle("white"),
            ]}
          >
            {score}
          </Text>
        </VStack>
      </HStack>

      <Spacer />

      {/* Forecast */}
      <VStack
        spacing={4}
        modifiers={[
          padding({ all: 10 }),
          background(isVisible ? "#155D31" : "#3A4556"),
        ]}
      >
        <Text
          modifiers={[
            font({ size: 11, weight: "semibold" }),
            opacity(0.7),
            foregroundStyle("white"),
          ]}
        >
          FORECAST
        </Text>
        <Text
          modifiers={[
            font({ size: 14 }),
            foregroundStyle("white"),
          ]}
        >
          {forecast}
        </Text>
      </VStack>

      {/* Last sighting */}
      <Text
        modifiers={[
          font({ size: 11 }),
          opacity(0.6),
          foregroundStyle("white"),
        ]}
      >
        {lastSighting}
      </Text>
    </VStack>
  );
};

const widget = createWidget<Props>("MountainOut", MountainOutWidget);

export default widget;
