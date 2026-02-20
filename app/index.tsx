import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useRouter } from "expo-router";
import { getUser } from "../src/lib/authStore";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const u = await getUser();
      router.replace(u ? "/(tabs)/missions" : "/(auth)/login");
    })();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator />
    </View>
  );
}
