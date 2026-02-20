import { Pressable, Text, View } from "react-native";
import type { Mission } from "../types/models";
import { Pill } from "./Pill";

export function MissionCard({ mission, onPress }: { mission: Mission; onPress: () => void }) {
  const remaining = Math.max(0, mission.totalSlots - mission.takenSlots);

  return (
    <Pressable onPress={onPress} className="bg-white border border-gray-100 rounded-3xl p-4 mb-3">
      <View className="flex-row items-center justify-between">
        <Text className="text-base font-semibold flex-1 pr-3">{mission.title}</Text>
        <Pill category={mission.category} />
      </View>

      <Text className="text-sm text-gray-600 mt-2">{mission.location}</Text>
      <Text className="text-sm text-gray-600 mt-1">{new Date(mission.dateISO).toLocaleString()}</Text>

      <View className="mt-3 flex-row items-center justify-between">
        <Text className="text-sm text-gray-700">Places restantes: {remaining}</Text>
        <Text className="text-sm text-gray-500">Voir</Text>
      </View>
    </Pressable>
  );
}
