import { Text, View } from "react-native";
import type { MissionCategory } from "../types/models";

const label: Record<MissionCategory, string> = {
  beach: "Plage",
  trees: "Arbres",
  workshop: "Atelier",
};

export function Pill({ category }: { category: MissionCategory }) {
  return (
    <View className="px-3 py-1 rounded-full bg-gray-100">
      <Text className="text-xs text-gray-700">{label[category]}</Text>
    </View>
  );
}
