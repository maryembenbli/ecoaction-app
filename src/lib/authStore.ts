import AsyncStorage from "@react-native-async-storage/async-storage";
import type { User } from "../types/models";

const KEY = "GM_USER";

export async function setUser(u: User) {
  await AsyncStorage.setItem(KEY, JSON.stringify(u));
}
export async function getUser(): Promise<User | null> {
  const v = await AsyncStorage.getItem(KEY);
  return v ? (JSON.parse(v) as User) : null;
}
export async function clearUser() {
  await AsyncStorage.removeItem(KEY);
}
