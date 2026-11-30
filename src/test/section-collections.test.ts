import { describe, expect, it } from "vitest";
import { moveCollectionItem, visibleCollectionItems } from "@/muftlo/section-collections";

describe("editable home collections", () => {
  it("moves a brand or project into the requested display position", () => {
    expect(moveCollectionItem(["A", "B", "C"], 2, -1)).toEqual(["A", "C", "B"]);
  });
  it("shows only items an admin keeps visible", () => {
    expect(visibleCollectionItems([{ name: "A" }, { name: "B", visible: false }])).toEqual([{ name: "A" }]);
  });
});
