import type { Product } from "@/types/product";

export type ConditionGrade = "new" | "like_new" | "good" | "fair";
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
