"use client";

import { useState } from "react";
import { saveProfile, syncProfileToCloud, type SavedProfile } from "@/lib/profile";
import { track } from "@/lib/analytics";
import { useProStatus } from "@/lib/useProStatus";
import { Button } from "@/components/ui/Button";

/**
 * "Save my details for next time": writes the tool's current landlord/property
 * fields into the saved properties (localStorage, plus cloud for Pro). A new
 * address saves as a new property for Pro; free users keep one.
 */
export function SaveDetailsButton({ getDetails }: { getDetails: () => SavedProfile }) {
  const { isPro } = useProStatus();
  const [state, setState] = useState<"idle" | "done" | "limited">("idle");
  return (
    <div className="space-y-1">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => {
          const saved = saveProfile(getDetails(), isPro);
          if (isPro) syncProfileToCloud();
          track("profile_saved", { limited: !!saved.limited });
          setState(saved.limited ? "limited" : "done");
          setTimeout(() => setState("idle"), saved.limited ? 8000 : 2500);
        }}
      >
        {state === "done" || state === "limited" ? "Saved for next time ✓" : "Save my details for next time"}
      </Button>
      {state === "limited" ? (
        <p className="text-xs text-ink/60">
          Free saves one property, so this replaced it.{" "}
          <a href="/pricing" className="text-brand-700 underline underline-offset-2">
            Pro saves every property
          </a>{" "}
          and syncs them across devices.
        </p>
      ) : null}
    </div>
  );
}
