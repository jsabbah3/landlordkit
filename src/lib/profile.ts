/**
 * Saved landlord/property records — the Pro data spine. Stored in the browser
 * (localStorage) so it works with no account; signed-in Pro users also sync
 * the whole store to the cloud (`/api/profile`).
 *
 * v2 shape: one landlord name shared across many properties, plus an "active"
 * property that tools prefill from. Free users keep one saved property; Pro
 * saves unlimited. v1 (a single flat record) migrates automatically.
 */
export interface SavedProfile {
  landlordName?: string;
  tenantName?: string;
  propertyAddress?: string;
  state?: string; // USPS code
  monthlyRent?: string;
  leaseStartDate?: string; // ISO
  leaseEndDate?: string; // ISO
  securityDeposit?: string;
  depositDate?: string; // ISO (move-in)
}

export type PropertyFields = Omit<SavedProfile, "landlordName">;
export interface SavedProperty extends PropertyFields {
  id: string;
}
export interface ProfileStore {
  v: 2;
  landlordName?: string;
  activeId?: string;
  properties: SavedProperty[];
}

export const FREE_PROPERTY_LIMIT = 1;
const KEY_V2 = "lk_profiles_v2";
const KEY_V1 = "lk_profile_v1";
export const PROFILE_EVENT = "lk-profile-change";

const blank = (v: unknown) => v == null || String(v).trim() === "";
export const emptyStore = (): ProfileStore => ({ v: 2, properties: [] });

/** Merge `patch` into `base`, ignoring empty/blank values so "Save" never wipes
 *  a stored field with a blank one. */
export function mergeProfile(base: SavedProfile, patch: SavedProfile): SavedProfile {
  const out = { ...base } as Record<string, unknown>;
  for (const [k, v] of Object.entries(patch)) {
    if (!blank(v)) out[k] = String(v);
  }
  return out as SavedProfile;
}

export function hasProfile(p: SavedProfile): boolean {
  return Object.values(p).some((v) => !blank(v));
}

function newId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

function splitLandlord(p: SavedProfile): { landlordName?: string; fields: PropertyFields } {
  const { landlordName, ...fields } = p;
  return { landlordName, fields };
}

const normAddr = (a?: string) => (a ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");

/** Accept anything (v1 record, v2 store, junk) and return a valid v2 store. */
export function migrateStore(raw: unknown): ProfileStore {
  if (!raw || typeof raw !== "object") return emptyStore();
  const r = raw as Record<string, unknown>;
  if (r.v === 2 && Array.isArray(r.properties)) {
    const properties = (r.properties as unknown[])
      .filter((p): p is SavedProperty => !!p && typeof p === "object" && typeof (p as SavedProperty).id === "string")
      .map((p) => ({ ...p }));
    const activeId = properties.some((p) => p.id === r.activeId) ? (r.activeId as string) : properties[0]?.id;
    return {
      v: 2,
      landlordName: typeof r.landlordName === "string" ? r.landlordName : undefined,
      activeId,
      properties,
    };
  }
  // v1: a single flat SavedProfile.
  const { landlordName, fields } = splitLandlord(r as SavedProfile);
  const store = emptyStore();
  if (!blank(landlordName)) store.landlordName = String(landlordName);
  if (hasProfile(fields)) {
    const id = newId();
    store.properties.push({ id, ...mergeProfile({}, fields) });
    store.activeId = id;
  }
  return store;
}

/** The active property flattened with the shared landlord name — what tools prefill from. */
export function activeProfile(store: ProfileStore): SavedProfile {
  const p = store.properties.find((x) => x.id === store.activeId);
  const out: SavedProfile = {};
  if (store.landlordName) out.landlordName = store.landlordName;
  if (p) {
    const { id: _id, ...fields } = p;
    void _id;
    Object.assign(out, fields);
  }
  return out;
}

export function profileFor(store: ProfileStore, id: string): SavedProfile {
  return activeProfile({ ...store, activeId: id });
}

export interface SaveResult {
  store: ProfileStore;
  /** True when a free user tried to add a property beyond the limit; the active one was updated instead. */
  limited: boolean;
}

/**
 * Save tool inputs into the store. A property address that matches a saved
 * property updates (and activates) that one; a new address adds a property
 * (Pro, or a free user's first). No address → update the active property.
 */
export function applySave(store: ProfileStore, patch: SavedProfile, isPro: boolean): SaveResult {
  const { landlordName, fields } = splitLandlord(patch);
  const next: ProfileStore = { ...store, properties: store.properties.map((p) => ({ ...p })) };
  if (!blank(landlordName)) next.landlordName = String(landlordName);
  if (!hasProfile(fields)) return { store: next, limited: false };

  const addr = normAddr(fields.propertyAddress);
  const match = addr ? next.properties.find((p) => normAddr(p.propertyAddress) === addr) : undefined;
  const active = next.properties.find((p) => p.id === next.activeId);

  let target: SavedProperty | undefined = match;
  let limited = false;
  if (!target) {
    const isNewAddress = !!addr && !!active && !blank(active.propertyAddress);
    if (active && !isNewAddress) {
      target = active;
    } else if (isPro || next.properties.length < FREE_PROPERTY_LIMIT) {
      target = { id: newId() };
      next.properties.push(target);
    } else {
      target = active ?? next.properties[0];
      limited = true;
    }
  }
  Object.assign(target, mergeProfile({}, fields));
  next.activeId = target.id;
  return { store: next, limited };
}

export function setActiveProperty(store: ProfileStore, id: string | undefined): ProfileStore {
  return { ...store, activeId: id };
}

export function removeProperty(store: ProfileStore, id: string): ProfileStore {
  const properties = store.properties.filter((p) => p.id !== id);
  return {
    ...store,
    properties,
    activeId: store.activeId === id ? properties[0]?.id : store.activeId,
  };
}

/** Union two stores by property id; `preferred` wins on conflicts. */
export function mergeStores(base: ProfileStore, preferred: ProfileStore): ProfileStore {
  const byId = new Map(base.properties.map((p) => [p.id, p]));
  for (const p of preferred.properties) byId.set(p.id, { ...byId.get(p.id), ...p });
  const properties = [...byId.values()];
  const activeId = [base.activeId, preferred.activeId].find((id) => properties.some((p) => p.id === id)) ?? properties[0]?.id;
  return {
    v: 2,
    landlordName: preferred.landlordName || base.landlordName,
    activeId,
    properties,
  };
}

export function propertyLabel(p: PropertyFields, index: number): string {
  const addr = p.propertyAddress?.trim();
  const tenant = p.tenantName?.trim();
  if (addr && tenant) return `${addr} (${tenant})`;
  return addr || tenant || `Property ${index + 1}`;
}

// ---------- browser storage ----------

export function loadStore(): ProfileStore {
  try {
    if (typeof localStorage === "undefined") return emptyStore();
    const v2 = localStorage.getItem(KEY_V2);
    if (v2) return migrateStore(JSON.parse(v2));
    const v1 = localStorage.getItem(KEY_V1);
    if (v1) {
      const migrated = migrateStore(JSON.parse(v1));
      writeStore(migrated, false);
      return migrated;
    }
  } catch {
    /* fall through */
  }
  return emptyStore();
}

export function writeStore(store: ProfileStore, notify = true): void {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(KEY_V2, JSON.stringify(store));
  } catch {
    /* storage blocked — ignore */
  }
  if (notify && typeof window !== "undefined") window.dispatchEvent(new Event(PROFILE_EVENT));
}

/** The active property (back-compat API every tool uses to prefill). */
export function loadProfile(): SavedProfile {
  return activeProfile(loadStore());
}

export function saveProfile(patch: SavedProfile, isPro = false): SavedProfile & { limited?: boolean } {
  const { store, limited } = applySave(loadStore(), patch, isPro);
  writeStore(store);
  return { ...activeProfile(store), limited };
}

export function clearProfile(): void {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(KEY_V2);
      localStorage.removeItem(KEY_V1);
    }
  } catch {
    /* ignore */
  }
}

// ---------- cloud sync (Pro) ----------

/** Fetch the cloud store for the signed-in Pro user (null otherwise). */
export async function fetchCloudStore(): Promise<ProfileStore | null> {
  try {
    const res = await fetch("/api/profile");
    if (!res.ok) return null;
    const json = (await res.json()) as { profile: unknown };
    return json.profile ? migrateStore(json.profile) : null;
  } catch {
    return null;
  }
}

/** Back-compat: the cloud store's active property. Also merges the cloud
 *  properties into local storage so the picker shows them on this device. */
export async function fetchCloudProfile(): Promise<SavedProfile | null> {
  const cloud = await fetchCloudStore();
  if (!cloud) return null;
  const merged = mergeStores(loadStore(), cloud);
  writeStore(merged);
  return activeProfile(merged);
}

/** Fire-and-forget push of the whole local store. localStorage stays the
 *  source of truth; this is best-effort cross-device sync. */
export function syncProfileToCloud(_ignored?: unknown): void {
  void _ignored;
  fetch("/api/profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ profile: loadStore() }),
  }).catch(() => {/* ignore */});
}
