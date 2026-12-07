import type { Product } from "./product";

export const usedGrades = ["like_new", "good", "fair"] as const;
export const conditionGrades = ["new", ...usedGrades] as const;
export type ConditionGrade = (typeof conditionGrades)[number];
export type InventoryStatus = "available" | "reserved" | "sold";

// One record represents one physical item. Prices use integer cents.
// Python will enforce positive integer prices and valid product relationships.
export type InventoryUnit = {
    id: string;
    productId: Product["id"];
    condition: ConditionGrade;
    conditionNotes: string;
    priceCents: number;
    currency: "USD";
    includedAccessories: string[];
    status: InventoryStatus;
};
