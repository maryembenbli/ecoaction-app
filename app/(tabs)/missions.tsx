import React, { useMemo, useState } from "react";
import { FlatList } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";

import { apiGetMissions } from "../../src/api/client";
import type { Mission, MissionCategory } from "../../src/types/models";

import { Button, Card, H2, Input, Paragraph, Text, XStack, YStack } from "tamagui";

type Cat = MissionCategory | "all";

export default function MissionsScreen() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<Cat>("all");

  const { data = [], isLoading, isError } = useQuery<Mission[]>({
    queryKey: ["missions", q, category],
    queryFn: () => apiGetMissions({ q, category }),
  });

  const cats: Cat[] = useMemo(() => ["all", "beach", "trees", "workshop"], []);

  return (
    <YStack f={1} bg="$background" p="$4" gap="$4">
      <YStack gap="$2">
        <H2>Missions</H2>

        <Input
          placeholder="Rechercher (titre, lieu, description)..."
          value={q}
          onChangeText={setQ}
        />

        <XStack gap="$2" flexWrap="wrap">
          {cats.map((c) => {
            const active = category === c;
            return (
              <Button
                key={c}
                size="$3"
                onPress={() => setCategory(c)}
                backgroundColor={active ? "black" : "white"}
                color={active ? "white" : "black"}
                borderWidth={1}
                borderColor="#e5e7eb"
                borderRadius={999}
              >
                {c === "all" ? "Tous" : c}
              </Button>
            );
          })}
        </XStack>

        {isLoading ? <Paragraph opacity={0.7}>Chargement...</Paragraph> : null}
        {isError ? <Text color="red">Erreur de chargement</Text> : null}
      </YStack>

      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => {
          const remaining = Math.max(0, item.totalSlots - item.takenSlots);
          return (
            <Card
              p="$4"
              mb="$3"
              borderRadius="$6"
              borderWidth={1}
              borderColor="#e5e7eb"
              backgroundColor="white"
              onPress={() => router.push(`/(tabs)/mission/${item.id}`)}
            >
              <YStack gap="$2">
                <XStack justifyContent="space-between" alignItems="center">
                  <Text fontWeight="800" fontSize="$6">
                    {item.title}
                  </Text>
                  <Text opacity={0.7}>{item.category}</Text>
                </XStack>

                <Paragraph opacity={0.7}>{item.location}</Paragraph>
                <Paragraph opacity={0.7}>
                  {new Date(item.dateISO).toLocaleString()}
                </Paragraph>

                <XStack justifyContent="space-between" alignItems="center" mt="$2">
                  <Paragraph>Places restantes: {remaining}</Paragraph>
                  <Button size="$2" backgroundColor="black" color="white">
                    Voir
                  </Button>
                </XStack>
              </YStack>
            </Card>
          );
        }}
      />
    </YStack>
  );
}
