"use client";

import { useEffect, useState } from "react";
import {
  loadStore,
  writeStore,
  setActiveProperty,
  propertyLabel,
  profileFor,
  PROFILE_EVENT,
  type ProfileStore,
  type SavedProfile,
} from "@/lib/profile";
import { track } from "@/lib/analytics";
import { Field, Select } from "@/components/ui/Field";

const NEW = "__new__";

/**
 * Switch which saved property a tool is filled from. Hidden until at least one
 * property is saved. Picking one makes it active everywhere and calls
 * `onSelect` with its details; "New property" calls it with only the landlord
 * name so the tool can clear the per-property fields.
 */
export function PropertyPicker({ onSelect }: { onSelect: (p: SavedProfile, isNew: boolean) => void }) {
  const [store, setStore] = useState<ProfileStore | null>(null);

  useEffect(() => {
    const refresh = () => setStore(loadStore());
    refresh();
    window.addEventListener(PROFILE_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(PROFILE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  if (!store || store.properties.length === 0) return null;

  return (
    <Field label="Saved property" htmlFor="lk-property-picker">
      <Select
        id="lk-property-picker"
        value={store.activeId ?? NEW}
        onChange={(e) => {
          const id = e.target.value;
          const next = setActiveProperty(store, id === NEW ? undefined : id);
          writeStore(next);
          track("property_switched", { new: id === NEW });
          if (id === NEW) onSelect(store.landlordName ? { landlordName: store.landlordName } : {}, true);
          else onSelect(profileFor(next, id), false);
        }}
      >
        {store.properties.map((p, i) => (
          <option key={p.id} value={p.id}>
            {propertyLabel(p, i)}
          </option>
        ))}
        <option value={NEW}>+ New property</option>
      </Select>
    </Field>
  );
}
