import React from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiGetMissionById, apiJoinMission } from "../../../src/api/client";
import { getUser } from "../../../src/lib/authStore";
import type { Mission, Participation } from "../../../src/types/models";

import { Button, Card, H2, Paragraph, Separator, Text, YStack, XStack } from "tamagui";

export default function MissionDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const qc = useQueryClient();

  const { data: mission, isLoading } = useQuery<Mission>({
    queryKey: ["mission", id],
    queryFn: () => apiGetMissionById(String(id)),
  });

  const joinMutation = useMutation({
    mutationFn: async () => {
      const u = await getUser();
      if (!u) throw new Error("Non connecté");
      return apiJoinMission(u.id, String(id));
    },
    onMutate: async () => {
      await qc.cancelQueries({ queryKey: ["mission", id] });
      await qc.cancelQueries({ queryKey: ["myParticipations"] });

      const prevMission = qc.getQueryData<Mission>(["mission", id]);

      // Optimistic: takenSlots +1
      if (prevMission) {
        qc.setQueryData<Mission>(["mission", id], {
          ...prevMission,
          takenSlots: prevMission.takenSlots + 1,
        });
      }

      // Optimistic: add participation (fake)
      const prevParts = qc.getQueryData<Participation[]>(["myParticipations"]) ?? [];
      qc.setQueryData<Participation[]>(["myParticipations"], [
        ...prevParts,
        {
          id: "optimistic",
          userId: "u1",
          missionId: String(id),
          createdAtISO: new Date().toISOString(),
        },
      ]);

      return { prevMission, prevParts };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prevMission) qc.setQueryData(["mission", id], ctx.prevMission);
      if (ctx?.prevParts) qc.setQueryData(["myParticipations"], ctx.prevParts);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["mission", id] });
      qc.invalidateQueries({ queryKey: ["missions"] });
      qc.invalidateQueries({ queryKey: ["myParticipations"] });
    },
  });

  if (isLoading || !mission) {
    return (
      <YStack f={1} justifyContent="center" alignItems="center" bg="$background">
        <Paragraph>Chargement...</Paragraph>
      </YStack>
    );
  }

  const remaining = Math.max(0, mission.totalSlots - mission.takenSlots);

  return (
    <YStack f={1} p="$4" gap="$4" bg="$background">
      <Button size="$3" variant="outlined" onPress={() => router.back()}>
        ← Retour
      </Button>

      <Card p="$4" borderRadius="$6" borderWidth={1} borderColor="#e5e7eb" backgroundColor="white">
        <YStack gap="$3">
          <H2>{mission.title}</H2>

          <YStack gap="$1">
            <Paragraph opacity={0.7}>{mission.location}</Paragraph>
            <Paragraph opacity={0.7}>{new Date(mission.dateISO).toLocaleString()}</Paragraph>
          </YStack>

          <Separator />

          <Paragraph>{mission.description}</Paragraph>

          <XStack justifyContent="space-between" alignItems="center" mt="$2">
            <Text opacity={0.7}>Places restantes</Text>
            <Text fontWeight="800" fontSize="$7">
              {remaining}
            </Text>
          </XStack>
        </YStack>
      </Card>

      <Button
        onPress={() => joinMutation.mutate()}
        disabled={joinMutation.isPending || remaining === 0}
        backgroundColor={remaining === 0 ? "#9ca3af" : "black"}
        color="white"
      >
        {joinMutation.isPending ? "Inscription..." : "S'inscrire"}
      </Button>

      {joinMutation.isError ? (
        <Text color="red">{(joinMutation.error as Error).message}</Text>
      ) : null}
    </YStack>
  );
}
