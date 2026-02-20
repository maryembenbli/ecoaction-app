import { useState } from "react";
import { useRouter } from "expo-router";
import { apiRegister } from "../../src/api/client";
import { setUser } from "../../src/lib/authStore";

import { Button, H2, Input, Paragraph, YStack, Text } from "tamagui";

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState("Green User");
  const [email, setEmail] = useState("new@green.com");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onRegister = async () => {
    setErr(null);
    setLoading(true);
    try {
      const user = await apiRegister(name.trim(), email.trim().toLowerCase());
      await setUser(user);
      router.replace("/(tabs)/missions");
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <YStack f={1} justifyContent="center" p="$5" gap="$4" bg="$background">
      <YStack gap="$2">
        <H2>Créer un compte</H2>
        <Paragraph opacity={0.7}>Rejoins GreenMissions en 30 secondes.</Paragraph>
      </YStack>

      <YStack gap="$2">
        <Text fontWeight="600">Nom</Text>
        <Input value={name} onChangeText={setName} placeholder="Votre nom" />
      </YStack>

      <YStack gap="$2">
        <Text fontWeight="600">Email</Text>
        <Input
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          placeholder="ex: you@mail.com"
        />
      </YStack>

      {err && (
        <Text color="red" fontSize="$3">
          {err}
        </Text>
      )}

      <Button
        onPress={onRegister}
        disabled={loading}
        backgroundColor="black"
        color="white"
      >
        {loading ? "Création..." : "Créer"}
      </Button>

      <Button variant="outlined" onPress={() => router.back()}>
        Retour
      </Button>
    </YStack>
  );
}
