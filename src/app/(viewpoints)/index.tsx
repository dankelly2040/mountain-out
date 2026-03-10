import { ScrollView } from "react-native";
import { getViewpoints } from "@/data/visibility";
import ViewpointCard from "@/components/viewpoint-card";

export default function ViewpointsScreen() {
  const viewpoints = getViewpoints();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}
    >
      {viewpoints.map((vp) => (
        <ViewpointCard key={vp.id} viewpoint={vp} />
      ))}
    </ScrollView>
  );
}
