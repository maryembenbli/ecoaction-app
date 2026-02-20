export type MissionCategory = "beach" | "trees" | "workshop";

export interface Mission {
  id: string;
  title: string;
  description: string;
  category: MissionCategory;
  dateISO: string;
  location: string;
  totalSlots: number;
  takenSlots: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Participation {
  id: string;
  userId: string;
  missionId: string;
  createdAtISO: string;
}
