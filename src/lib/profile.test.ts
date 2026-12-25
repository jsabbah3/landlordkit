import { describe, it, expect } from "vitest";
import { mergeProfile, hasProfile } from "./profile";

describe("mergeProfile", () => {
  it("overlays new values onto the base", () => {
    expect(mergeProfile({ landlordName: "A" }, { tenantName: "B" })).toEqual({
      landlordName: "A",
      tenantName: "B",
    });
  });

  it("never wipes a stored field with a blank/whitespace value", () => {
    const out = mergeProfile({ landlordName: "Jane" }, { landlordName: "", tenantName: "  " });
    expect(out.landlordName).toBe("Jane");
    expect(out.tenantName).toBeUndefined();
  });

  it("overwrites when a real new value is provided", () => {
    expect(mergeProfile({ monthlyRent: "2000" }, { monthlyRent: "2100" }).monthlyRent).toBe("2100");
  });

  it("coerces values to strings", () => {
    expect(mergeProfile({}, { monthlyRent: 1500 as unknown as string }).monthlyRent).toBe("1500");
  });
});

describe("hasProfile", () => {
  it("is false for empty/blank-only records", () => {
    expect(hasProfile({})).toBe(false);
    expect(hasProfile({ landlordName: "", tenantName: "  " })).toBe(false);
  });
  it("is true once any real value exists", () => {
    expect(hasProfile({ propertyAddress: "123 Main St" })).toBe(true);
  });
});

import { migrateStore, applySave, activeProfile, removeProperty, mergeStores, setActiveProperty, emptyStore } from "./profile";

describe("multi-property store", () => {
  it("migrates a v1 record into one active property + shared landlord", () => {
    const s = migrateStore({ landlordName: "Jane", propertyAddress: "1 Main St", monthlyRent: "1500" });
    expect(s.v).toBe(2);
    expect(s.landlordName).toBe("Jane");
    expect(s.properties).toHaveLength(1);
    expect(activeProfile(s)).toEqual({ landlordName: "Jane", propertyAddress: "1 Main St", monthlyRent: "1500" });
  });

  it("migrates junk to an empty store", () => {
    expect(migrateStore(null)).toEqual(emptyStore());
    expect(migrateStore("x")).toEqual(emptyStore());
  });

  it("repairs a v2 store whose activeId is missing", () => {
    const s = migrateStore({ v: 2, activeId: "gone", properties: [{ id: "a", propertyAddress: "1 Main" }] });
    expect(s.activeId).toBe("a");
  });

  it("Pro: a new address adds a property and makes it active", () => {
    let s = applySave(emptyStore(), { landlordName: "Jane", propertyAddress: "1 Main St" }, true).store;
    s = applySave(s, { propertyAddress: "22 Oak Ave", tenantName: "Bo" }, true).store;
    expect(s.properties).toHaveLength(2);
    expect(activeProfile(s)).toMatchObject({ landlordName: "Jane", propertyAddress: "22 Oak Ave", tenantName: "Bo" });
  });

  it("matching an existing address updates that property (case/punctuation-insensitive)", () => {
    let s = applySave(emptyStore(), { propertyAddress: "1 Main St.", monthlyRent: "1500" }, true).store;
    s = applySave(s, { propertyAddress: "22 Oak" }, true).store;
    s = applySave(s, { propertyAddress: "1 main st", monthlyRent: "1600" }, true).store;
    expect(s.properties).toHaveLength(2);
    expect(activeProfile(s).monthlyRent).toBe("1600");
  });

  it("no address in the patch updates the active property", () => {
    let s = applySave(emptyStore(), { propertyAddress: "1 Main" }, true).store;
    s = applySave(s, { tenantName: "Al" }, true).store;
    expect(s.properties).toHaveLength(1);
    expect(activeProfile(s).tenantName).toBe("Al");
  });

  it("free users are limited to one property; the active one is updated instead", () => {
    let s = applySave(emptyStore(), { propertyAddress: "1 Main" }, false).store;
    const r = applySave(s, { propertyAddress: "22 Oak" }, false);
    s = r.store;
    expect(r.limited).toBe(true);
    expect(s.properties).toHaveLength(1);
    expect(activeProfile(s).propertyAddress).toBe("22 Oak");
  });

  it("'New property' (no active) adds one for Pro", () => {
    let s = applySave(emptyStore(), { propertyAddress: "1 Main" }, true).store;
    s = setActiveProperty(s, undefined);
    s = applySave(s, { tenantName: "New tenant" }, true).store;
    expect(s.properties).toHaveLength(2);
  });

  it("saving only a landlord name never creates a property", () => {
    const s = applySave(emptyStore(), { landlordName: "Jane" }, true).store;
    expect(s.properties).toHaveLength(0);
    expect(s.landlordName).toBe("Jane");
  });

  it("removeProperty re-points the active property", () => {
    let s = applySave(emptyStore(), { propertyAddress: "1 Main" }, true).store;
    s = applySave(s, { propertyAddress: "22 Oak" }, true).store;
    s = removeProperty(s, s.activeId!);
    expect(s.properties).toHaveLength(1);
    expect(activeProfile(s).propertyAddress).toBe("1 Main");
  });

  it("mergeStores unions by id, preferred wins", () => {
    const a = { v: 2 as const, activeId: "x", properties: [{ id: "x", monthlyRent: "1" }, { id: "y" }] };
    const b = { v: 2 as const, landlordName: "C", properties: [{ id: "x", monthlyRent: "2" }, { id: "z" }] };
    const m = mergeStores(a, b);
    expect(m.properties.map((p) => p.id).sort()).toEqual(["x", "y", "z"]);
    expect(m.properties.find((p) => p.id === "x")!.monthlyRent).toBe("2");
    expect(m.landlordName).toBe("C");
    expect(m.activeId).toBe("x");
  });
});
