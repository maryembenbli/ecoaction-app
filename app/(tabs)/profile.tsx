// import { View, Text, Pressable } from "react-native";
// import { useQuery } from "@tanstack/react-query";
// import { getUser, clearUser } from "../../src/lib/authStore";
// import { apiGetMyParticipations } from "../../src/api/client";
// import { useEffect, useState } from "react";
// import type { User, Participation } from "../../src/types/models";
// import { useRouter } from "expo-router";

// export default function Profile() {
//   const router = useRouter();
//   const [u, setU] = useState<User | null>(null);

//   useEffect(() => {
//     getUser().then(setU);
//   }, []);

//   const { data: parts = [] } = useQuery<Participation[]>({
//     queryKey: ["profileParticipations", u?.id],
//     queryFn: () => apiGetMyParticipations(u!.id),
//     enabled: Boolean(u?.id),
//   });

//   const onLogout = async () => {
//     await clearUser();
//     router.replace("/(auth)/login");
//   };

//   return (
//     <View className="flex-1 bg-white px-5 pt-8">
//       <Text className="text-2xl font-bold">Profil</Text>

//       <View className="mt-5 bg-gray-50 rounded-3xl p-5">
//         <Text className="text-gray-700">Nom</Text>
//         <Text className="font-semibold">{u?.name ?? "-"}</Text>

//         <Text className="text-gray-700 mt-4">Email</Text>
//         <Text className="font-semibold">{u?.email ?? "-"}</Text>

//         <Text className="text-gray-700 mt-4">Actions réalisées</Text>
//         <Text className="text-3xl font-bold">{parts.length}</Text>
//       </View>

//       <Pressable onPress={onLogout} className="mt-6 bg-black rounded-2xl py-4 items-center">
//         <Text className="text-white font-semibold">Se déconnecter</Text>
//       </Pressable>
//     </View>
//   );
// }

import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";

import { getUser, clearUser } from "../../src/lib/authStore";
import { apiGetMyParticipations } from "../../src/api/client";
import type { User, Participation } from "../../src/types/models";

import { Button, Card, H2, Paragraph, Separator, XStack, YStack } from "tamagui";

export default function Profile() {
  const router = useRouter();
  const [u, setU] = useState<User | null>(null);

  useEffect(() => {
    getUser().then(setU);
  }, []);

  const { data: parts = [] } = useQuery<Participation[]>({
    queryKey: ["profileParticipations", u?.id],
    queryFn: () => apiGetMyParticipations(u!.id),
    enabled: Boolean(u?.id),
  });

  const onLogout = async () => {
    await clearUser();
    router.replace("/(auth)/login");
  };

  return (
    <YStack f={1} p="$4" gap="$4" bg="$background">
      <H2>Profil</H2>

      <Card p="$4" borderRadius="$6" borderWidth={1} borderColor="#e5e7eb" backgroundColor="white">
        <YStack gap="$3">
          <XStack justifyContent="space-between" alignItems="center">
            <Paragraph opacity={0.7}>Nom</Paragraph>
            <Paragraph fontWeight="700">{u?.name ?? "-"}</Paragraph>
          </XStack>

          <XStack justifyContent="space-between" alignItems="center">
            <Paragraph opacity={0.7}>Email</Paragraph>
            <Paragraph fontWeight="700">{u?.email ?? "-"}</Paragraph>
          </XStack>

          <Separator />

          <XStack justifyContent="space-between" alignItems="center">
            <Paragraph opacity={0.7}>Actions réalisées</Paragraph>
            <Paragraph fontWeight="800" fontSize="$8">
              {parts.length}
            </Paragraph>
          </XStack>
        </YStack>
      </Card>

      <Button onPress={onLogout} backgroundColor="black" color="white">
        Se déconnecter
      </Button>
    </YStack>
  );
}
