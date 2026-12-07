import type { ConditionGrade } from "../types/inventory-unit";

export const conditionLabels: Record<ConditionGrade, string> = {
    new: "New",
    like_new: "Used · Like New",
    good: "Used · Good",
    fair: "Used · Fair",
};
