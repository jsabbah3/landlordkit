"use client";

import { useEffect, useState } from "react";
import {
  loadStore,
  writeStore,
  removeProperty,
  propertyLabel,
  fetchCloudProfile,
  syncProfileToCloud,
  FREE_PROPERTY_LIMIT,
  PROFILE_EVENT,
  type ProfileStore,
} from "@/lib/profile";
import { track } from "@/lib/analytics";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

/** Lists the saved properties on this device (plus cloud for Pro) and lets the user remove them. */
export function SavedProperties({ isPro }: { isPro: boolean }) {
  const [store, setStore] = useState<ProfileStore | null>(null);

  useEffect(() => {
    const refresh = () => setStore(loadStore());
    refresh();
    window.addEventListener(PROFILE_EVENT, refresh);
    if (isPro) fetchCloudProfile().then(refresh);
    return () => window.removeEventListener(PROFILE_EVENT, refresh);
  }, [isPro]);

  if (!store) return null;

  return (
    <Card>
      <CardBody className="space-y-3">
        <div>
          <h2 className="font-semibold">Saved properties</h2>
          <p className="text-sm text-ink/60">
            {isPro
              ? "Saved properties sync across your devices. Pick one from any tool to fill it in."
              : `Free saves ${FREE_PROPERTY_LIMIT} property in this browser. Pro saves every property and syncs them across devices.`}
          </p>
        </div>
        {store.landlordName ? (
          <p className="text-sm">
            <span className="text-ink/55">Landlord name:</span> {store.landlordName}
          </p>
        ) : null}
        {store.properties.length === 0 ? (
          <p className="text-sm text-ink/55">
            None yet. Use &ldquo;Save my details for next time&rdquo; in the rent receipt, rent increase or lease renewal tool.
          </p>
        ) : (
          <ul className="divide-y divide-line rounded-lg border border-line">
            {store.properties.map((p, i) => (
              <li key={p.id} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium">{propertyLabel(p, i)}</p>
                  <p className="text-ink/55">
                    {[p.monthlyRent && `$${p.monthlyRent}/mo`, p.state].filter(Boolean).join(" · ") || "\u00a0"}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (!window.confirm(`Remove ${propertyLabel(p, i)}?`)) return;
                    const next = removeProperty(store, p.id);
                    writeStore(next);
                    if (isPro) syncProfileToCloud();
                    track("property_removed");
                  }}
                >
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardBody>
    </Card>
  );
}
