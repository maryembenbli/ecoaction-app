// import { Stack } from "expo-router";
// import { QueryClientProvider } from "@tanstack/react-query";
// import { queryClient, restoreQueryCache } from "../src/lib/queryClient";
// import { useEffect, useState } from "react";
// import { ActivityIndicator, View } from "react-native";

// export default function RootLayout() {
//   const [ready, setReady] = useState(false);

//   useEffect(() => {
//     restoreQueryCache().then(() => setReady(true));
//   }, []);

//   if (!ready) {
//     return (
//       <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//         <ActivityIndicator />
//       </View>
//     );
//   }

//   return (
//     <QueryClientProvider client={queryClient}>
//       <Stack screenOptions={{ headerShown: false }} />
//     </QueryClientProvider>
//   );
// }
import { Stack } from "expo-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient, restoreQueryCache } from "../src/lib/queryClient";
import { useEffect, useState } from "react";
import { ActivityIndicator } from "react-native";

import { TamaguiProvider } from "tamagui";
import tamaguiConfig from "../tamagui.config";

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    restoreQueryCache().then(() => setReady(true));
  }, []);

  if (!ready) return <ActivityIndicator />;

  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{ headerShown: false }} />
      </QueryClientProvider>
    </TamaguiProvider>
  );
}

