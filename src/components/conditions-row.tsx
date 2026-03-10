import { View, Text } from "react-native";
import * as AC from "@bacons/apple-colors";

interface ConditionItem {
  label: string;
  value: string;
  icon: string;
}

export default function ConditionsRow({ items }: { items: ConditionItem[] }) {
  return (
    <View
      style={{
        flexDirection: "row",
        gap: 8,
        paddingHorizontal: 16,
      }}
    >
      {items.map((item) => (
        <View
          key={item.label}
          style={{
            flex: 1,
            backgroundColor: AC.secondarySystemBackground as any,
            borderRadius: 14,
            borderCurve: "continuous",
            padding: 12,
            alignItems: "center",
            gap: 4,
          }}
        >
          <Text style={{ fontSize: 20 }}>{item.icon}</Text>
          <Text
            style={{
              color: AC.label as any,
              fontSize: 16,
              fontWeight: "600",
              fontVariant: ["tabular-nums"],
            }}
          >
            {item.value}
          </Text>
          <Text style={{ color: AC.tertiaryLabel as any, fontSize: 11 }}>
            {item.label}
          </Text>
        </View>
      ))}
    </View>
  );
}
