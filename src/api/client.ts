// import type { Mission, Participation, User, MissionCategory } from "../types/models";

// let missions: Mission[] = [
//   {
//     id: "1",
//     title: "Nettoyage plage",
//     description: "Collecte des déchets + tri. Gants fournis. Venez en baskets.",
//     category: "beach",
//     dateISO: "2026-02-20T09:00:00Z",
//     location: "Nice",
//     totalSlots: 20,
//     takenSlots: 5,
//   },
//   {
//     id: "2",
//     title: "Plantation arbres",
//     description: "Reboisement participatif avec encadrement.",
//     category: "trees",
//     dateISO: "2026-02-22T10:00:00Z",
//     location: "Paris",
//     totalSlots: 30,
//     takenSlots: 10,
//   },
//   {
//     id: "3",
//     title: "Atelier zéro déchet",
//     description: "Apprendre à réduire le plastique au quotidien.",
//     category: "workshop",
//     dateISO: "2026-02-25T14:00:00Z",
//     location: "Tunis",
//     totalSlots: 15,
//     takenSlots: 3,
//   },
// ];

// let participations: Participation[] = [];

// const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

// export async function apiLogin(email: string): Promise<User> {
//   await wait(300);
//   return { id: "u1", name: "Green User", email };
// }

// export async function apiRegister(name: string, email: string): Promise<User> {
//   await wait(300);
//   return { id: "u1", name, email };
// }

// export async function apiGetMissions(params?: { q?: string; category?: MissionCategory | "all" }) {
//   await wait(250);
//   const q = params?.q?.trim().toLowerCase() ?? "";
//   const cat = params?.category ?? "all";

//   return missions.filter((m) => {
//     const okCat = cat === "all" ? true : m.category === cat;
//     const okQ =
//       q.length === 0
//         ? true
//         : (m.title + " " + m.description + " " + m.location).toLowerCase().includes(q);
//     return okCat && okQ;
//   });
// }

// export async function apiGetMissionById(id: string) {
//   await wait(150);
//   const m = missions.find((x) => x.id === id);
//   if (!m) throw new Error("Mission introuvable");
//   return m;
// }

// export async function apiGetMyParticipations(userId: string) {
//   await wait(200);
//   return participations.filter((p) => p.userId === userId);
// }

// export async function apiJoinMission(userId: string, missionId: string) {
//   await wait(250);

//   const exists = participations.some((p) => p.userId === userId && p.missionId === missionId);
//   if (exists) throw new Error("Déjà inscrit(e)");

//   const m = missions.find((x) => x.id === missionId);
//   if (!m) throw new Error("Mission introuvable");
//   if (m.takenSlots >= m.totalSlots) throw new Error("Plus de places");

//   m.takenSlots += 1;

//   const part: Participation = {
//     id: Date.now().toString(),
//     userId,
//     missionId,
//     createdAtISO: new Date().toISOString(),
//   };
//   participations.push(part);
//   return part;
// }

// export async function apiCancelParticipation(participationId: string) {
//   await wait(200);

//   const p = participations.find((x) => x.id === participationId);
//   if (!p) return;

//   participations = participations.filter((x) => x.id !== participationId);

//   const m = missions.find((x) => x.id === p.missionId);
//   if (m) m.takenSlots = Math.max(0, m.takenSlots - 1);
// }

// import type { Mission, Participation, User, MissionCategory } from "../types/models";

// const BASE = "http://localhost:3001";

// async function http<T>(url: string, init?: RequestInit): Promise<T> {
//   const res = await fetch(url, {
//     headers: { "Content-Type": "application/json" },
//     ...init,
//   });
//   if (!res.ok) {
//     const txt = await res.text().catch(() => "");
//     throw new Error(`HTTP ${res.status} ${txt}`);
//   }
//   return (await res.json()) as T;
// }

// // ---------- AUTH (mock stored in json-server) ----------
// export async function apiLogin(email: string): Promise<User> {
//   // simple: if user exists return it else create
//   const users = await http<User[]>(`${BASE}/users?email=${encodeURIComponent(email)}`);
//   if (users.length > 0) return users[0];

//   const created = await http<User>(`${BASE}/users`, {
//     method: "POST",
//     body: JSON.stringify({ id: cryptoId(), name: "Green User", email }),
//   });
//   return created;
// }

// export async function apiRegister(name: string, email: string): Promise<User> {
//   const created = await http<User>(`${BASE}/users`, {
//     method: "POST",
//     body: JSON.stringify({ id: cryptoId(), name, email }),
//   });
//   return created;
// }

// // ---------- MISSIONS ----------
// export async function apiGetMissions(params?: { q?: string; category?: MissionCategory | "all" }) {
//   const q = params?.q?.trim().toLowerCase() ?? "";
//   const cat = params?.category ?? "all";

//   // json-server supports: ?q=... (full-text) and ?category=...
//   const qs = new URLSearchParams();
//   if (q) qs.set("q", q);
//   if (cat !== "all") qs.set("category", cat);

//   const url = `${BASE}/missions${qs.toString() ? `?${qs}` : ""}`;
//   return http<Mission[]>(url);
// }

// export async function apiGetMissionById(id: string) {
//   return http<Mission>(`${BASE}/missions/${encodeURIComponent(id)}`);
// }

// // ---------- PARTICIPATIONS ----------
// export async function apiGetMyParticipations(userId: string) {
//   return http<Participation[]>(`${BASE}/participations?userId=${encodeURIComponent(userId)}`);
// }

// export async function apiJoinMission(userId: string, missionId: string) {
//   // prevent duplicate
//   const exists = await http<Participation[]>(
//     `${BASE}/participations?userId=${encodeURIComponent(userId)}&missionId=${encodeURIComponent(missionId)}`
//   );
//   if (exists.length > 0) throw new Error("Déjà inscrit(e)");

//   const m = await apiGetMissionById(missionId);
//   if (m.takenSlots >= m.totalSlots) throw new Error("Plus de places");

//   // update mission takenSlots
//   await http<Mission>(`${BASE}/missions/${missionId}`, {
//     method: "PATCH",
//     body: JSON.stringify({ takenSlots: m.takenSlots + 1 }),
//   });

//   // create participation
//   const part: Participation = {
//     id: cryptoId(),
//     userId,
//     missionId,
//     createdAtISO: new Date().toISOString(),
//   };

//   return http<Participation>(`${BASE}/participations`, {
//     method: "POST",
//     body: JSON.stringify(part),
//   });
// }

// export async function apiCancelParticipation(participationId: string) {
//   // read participation
//   const p = await http<Participation>(`${BASE}/participations/${participationId}`);

//   // delete participation
//   await http<void>(`${BASE}/participations/${participationId}`, { method: "DELETE" });

//   // decrement mission takenSlots
//   const m = await apiGetMissionById(p.missionId);
//   await http<Mission>(`${BASE}/missions/${p.missionId}`, {
//     method: "PATCH",
//     body: JSON.stringify({ takenSlots: Math.max(0, m.takenSlots - 1) }),
//   });
// }

// function cryptoId() {
//   // works in web; for RN you can replace later
//   return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
// }

import type { Mission, Participation, User, MissionCategory } from "../types/models";

const BASE = "http://localhost:3001";

async function http<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} ${res.statusText} ${text}`);
  }

  // json-server يرجّع 204 في delete
  if (res.status === 204) return undefined as T;

  return (await res.json()) as T;
}

/** ✅ LOGIN (simulé عبر users) */
export async function apiLogin(email: string): Promise<User> {
  const mail = email.trim().toLowerCase();
  const users = await http<User[]>(`${BASE}/users?email=${encodeURIComponent(mail)}`);
  if (users.length === 0) throw new Error("Compte introuvable. Crée un compte.");
  return users[0];
}

/** ✅ REGISTER (POST /users) */
export async function apiRegister(name: string, email: string): Promise<User> {
  const mail = email.trim().toLowerCase();
  const existing = await http<User[]>(`${BASE}/users?email=${encodeURIComponent(mail)}`);
  if (existing.length > 0) throw new Error("Email déjà utilisé.");

  const newUser: Omit<User, "id"> = { name: name.trim(), email: mail };
  const created = await http<User>(`${BASE}/users`, {
    method: "POST",
    body: JSON.stringify(newUser),
  });
  return created;
}

/** ✅ MISSIONS list + search + filter */
export async function apiGetMissions(params?: { q?: string; category?: MissionCategory | "all" }) {
  const q = params?.q?.trim().toLowerCase() ?? "";
  const cat = params?.category ?? "all";

  // json-server: filter category via query param
  const qs: string[] = [];
  if (cat !== "all") qs.push(`category=${encodeURIComponent(cat)}`);
  const url = `${BASE}/missions${qs.length ? `?${qs.join("&")}` : ""}`;

  const missions = await http<Mission[]>(url);

  // search textuelle côté front (json-server ما يعملش full-text على multiple fields بسهولة)
  if (!q) return missions;

  return missions.filter((m) =>
    (m.title + " " + m.description + " " + m.location).toLowerCase().includes(q)
  );
}

export async function apiGetMissionById(id: string) {
  return http<Mission>(`${BASE}/missions/${encodeURIComponent(id)}`);
}

/** ✅ PARTICIPATIONS */
export async function apiGetMyParticipations(userId: string) {
  return http<Participation[]>(`${BASE}/participations?userId=${encodeURIComponent(userId)}`);
}

/** ✅ JOIN mission = POST participation + PATCH mission takenSlots */
export async function apiJoinMission(userId: string, missionId: string) {
  // 1) check already joined
  const existing = await http<Participation[]>(
    `${BASE}/participations?userId=${encodeURIComponent(userId)}&missionId=${encodeURIComponent(missionId)}`
  );
  if (existing.length > 0) throw new Error("Déjà inscrit(e)");

  // 2) get mission + check slots
  const m = await apiGetMissionById(missionId);
  if (m.takenSlots >= m.totalSlots) throw new Error("Plus de places");

  // 3) create participation
  const part: Omit<Participation, "id"> = {
    userId,
    missionId,
    createdAtISO: new Date().toISOString(),
  };
  const created = await http<Participation>(`${BASE}/participations`, {
    method: "POST",
    body: JSON.stringify(part),
  });

  // 4) update takenSlots
  await http<Mission>(`${BASE}/missions/${encodeURIComponent(missionId)}`, {
    method: "PATCH",
    body: JSON.stringify({ takenSlots: m.takenSlots + 1 }),
  });

  return created;
}

/** ✅ CANCEL participation = DELETE + PATCH takenSlots -1 */
export async function apiCancelParticipation(participationId: string) {
  // need participation to know missionId
  const p = await http<Participation>(`${BASE}/participations/${encodeURIComponent(participationId)}`);

  // delete participation
  await http<void>(`${BASE}/participations/${encodeURIComponent(participationId)}`, {
    method: "DELETE",
  });

  // decrement mission slots
  const m = await apiGetMissionById(p.missionId);
  await http<Mission>(`${BASE}/missions/${encodeURIComponent(p.missionId)}`, {
    method: "PATCH",
    body: JSON.stringify({ takenSlots: Math.max(0, m.takenSlots - 1) }),
  });
}