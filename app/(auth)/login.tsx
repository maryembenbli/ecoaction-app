import { useState } from "react";
import { useRouter } from "expo-router";
import { apiLogin } from "../../src/api/client";
import { setUser } from "../../src/lib/authStore";

import { Button, H1, Input, Paragraph, YStack, Text } from "tamagui";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("test@green.com");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onLogin = async () => {
    setErr(null);
    setLoading(true);
    try {
      const user = await apiLogin(email.trim().toLowerCase());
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
        <H1>GreenMissions</H1>
        <Paragraph opacity={0.7}>
          Connecte-toi pour voir les missions.
        </Paragraph>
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
        onPress={onLogin}
        disabled={loading}
        backgroundColor="black"
        color="white"
      >
        {loading ? "Connexion..." : "Se connecter"}
      </Button>

      <Button
        variant="outlined"
        onPress={() => router.push("/(auth)/register")}
      >
        Créer un compte
      </Button>
    </YStack>
  );
}
