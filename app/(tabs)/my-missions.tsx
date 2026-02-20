// import React, { useEffect, useState } from "react";
// import { FlatList } from "react-native";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// import {
//   apiCancelParticipation,
//   apiGetMyParticipations,
//   apiGetMissionById,
// } from "../../src/api/client";
// import { getUser } from "../../src/lib/authStore";
// import type { Participation, Mission } from "../../src/types/models";

// import { Button, Card, H2, Paragraph, Text, YStack } from "tamagui";

// export default function MyMissions() {
//   const qc = useQueryClient();
//   const [userId, setUserId] = useState<string>("");

//   useEffect(() => {
//     getUser().then((u) => setUserId(u?.id ?? ""));
//   }, []);

//   const { data: parts = [] } = useQuery<Participation[]>({
//     queryKey: ["myParticipations"],
//     queryFn: async () => {
//       if (!userId) return [];
//       return apiGetMyParticipations(userId);
//     },
//     enabled: Boolean(userId),
//   });

//   const { data: missions = [] } = useQuery<Mission[]>({
//     queryKey: ["myMissionsDetails", parts.map((p) => p.missionId).join(",")],
//     queryFn: async () => {
//       const arr = await Promise.all(parts.map((p) => apiGetMissionById(p.missionId)));
//       return arr;
//     },
//     enabled: parts.length > 0,
//   });

//   const cancelMutation = useMutation({
//     mutationFn: (participationId: string) => apiCancelParticipation(participationId),
//     onMutate: async (pid) => {
//       await qc.cancelQueries({ queryKey: ["myParticipations"] });
//       const prev = qc.getQueryData<Participation[]>(["myParticipations"]) ?? [];
//       qc.setQueryData<Participation[]>(["myParticipations"], prev.filter((x) => x.id !== pid));
//       return { prev };
//     },
//     onError: (_e, _v, ctx) => {
//       if (ctx?.prev) qc.setQueryData(["myParticipations"], ctx.prev);
//     },
//     onSettled: () => {
//       qc.invalidateQueries({ queryKey: ["myParticipations"] });
//       qc.invalidateQueries({ queryKey: ["missions"] });
//     },
//   });

//   return (
//     <YStack f={1} p="$4" gap="$4" bg="$background">
//       <YStack gap="$1">
//         <H2>Mes Missions</H2>
//         <Paragraph opacity={0.7}>Ton agenda personnel</Paragraph>
//       </YStack>

//       {parts.length === 0 ? (
//         <Paragraph opacity={0.7}>Aucune participation pour le moment.</Paragraph>
//       ) : (
//         <FlatList
//           data={parts}
//           keyExtractor={(p) => p.id}
//           renderItem={({ item }) => {
//             const m = missions.find((x) => x.id === item.missionId);

//             return (
//               <Card
//                 p="$4"
//                 mb="$3"
//                 borderRadius="$6"
//                 borderWidth={1}
//                 borderColor="#e5e7eb"
//                 backgroundColor="white"
//               >
//                 <YStack gap="$2">
//                   <Text fontWeight="800" fontSize="$6">
//                     {m?.title ?? "Mission"}
//                   </Text>
//                   <Paragraph opacity={0.7}>{m?.location ?? ""}</Paragraph>

//                   <Button
//                     onPress={() => cancelMutation.mutate(item.id)}
//                     disabled={cancelMutation.isPending}
//                     backgroundColor="#dc2626"
//                     color="white"
//                   >
//                     {cancelMutation.isPending ? "Annulation..." : "Annuler"}
//                   </Button>
//                 </YStack>
//               </Card>
//             );
//           }}
//         />
//       )}
//     </YStack>
//   );
// }

import React, { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  apiCancelParticipation,
  apiGetMyParticipations,
  apiGetMissionById,
} from "../../src/api/client";
import { getUser } from "../../src/lib/authStore";
import type { Participation, Mission } from "../../src/types/models";

import { Button, Card, H2, Paragraph, Text, YStack } from "tamagui";

export default function MyMissions() {
  const qc = useQueryClient();
  const [userId, setUserId] = useState<string>("");

  useEffect(() => {
    getUser().then((u) => setUserId(u?.id ?? ""));
  }, []);

  
  const { data: parts = [] } = useQuery<Participation[]>({
    queryKey: ["myParticipations", userId],
    queryFn: async () => {
      if (!userId) return [];
      return apiGetMyParticipations(userId);
    },
    enabled: Boolean(userId),
  });

  const missionIdsKey = parts.map((p) => p.missionId).sort().join(",");

  const { data: missions = [] } = useQuery<Mission[]>({
    queryKey: ["myMissionsDetails", userId, missionIdsKey],
    queryFn: async () => {
      const arr = await Promise.all(parts.map((p) => apiGetMissionById(p.missionId)));
      return arr;
    },
    enabled: Boolean(userId) && parts.length > 0,
  });

  const cancelMutation = useMutation({
    mutationFn: (participationId: string) => apiCancelParticipation(participationId),

    onMutate: async (pid) => {
      // ✅ نفس queryKey
      await qc.cancelQueries({ queryKey: ["myParticipations", userId] });

      const prev = qc.getQueryData<Participation[]>(["myParticipations", userId]) ?? [];
      qc.setQueryData<Participation[]>(
        ["myParticipations", userId],
        prev.filter((x) => x.id !== pid)
      );

      return { prev };
    },

    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(["myParticipations", userId], ctx.prev);
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["myParticipations", userId] });
      qc.invalidateQueries({ queryKey: ["missions"] });
      qc.invalidateQueries({ queryKey: ["mission"] }); // au cas où détails ouverts
    },
  });

  return (
    <YStack f={1} p="$4" gap="$4" bg="$background">
      <YStack gap="$1">
        <H2>Mes Missions</H2>
        <Paragraph opacity={0.7}>Ton agenda personnel</Paragraph>
      </YStack>

      {parts.length === 0 ? (
        <Paragraph opacity={0.7}>Aucune participation pour le moment.</Paragraph>
      ) : (
        <FlatList
          data={parts}
          keyExtractor={(p) => p.id}
          renderItem={({ item }) => {
            const m = missions.find((x) => x.id === item.missionId);

            return (
              <Card
                p="$4"
                mb="$3"
                borderRadius="$6"
                borderWidth={1}
                borderColor="#e5e7eb"
                backgroundColor="white"
              >
                <YStack gap="$2">
                  <Text fontWeight="800" fontSize="$6">
                    {m?.title ?? "Mission"}
                  </Text>
                  <Paragraph opacity={0.7}>{m?.location ?? ""}</Paragraph>

                  <Button
                    onPress={() => cancelMutation.mutate(item.id)}
                    disabled={cancelMutation.isPending}
                    backgroundColor="#dc2626"
                    color="white"
                  >
                    {cancelMutation.isPending ? "Annulation..." : "Annuler"}
                  </Button>
                </YStack>
              </Card>
            );
          }}
        />
      )}
    </YStack>
  );
}