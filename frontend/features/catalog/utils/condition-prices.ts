import type { ConditionGrade, InventoryUnit } from "../types/inventory-unit";

export type ConditionPrice = {
    condition: ConditionGrade;
    priceCents: number;
    currency: InventoryUnit["currency"];
};

const conditionOrder: ConditionGrade[] = ["new", "like_new", "good", "fair"];

export function getConditionPrices(
    productId: string,
    units: InventoryUnit[],
): ConditionPrice[] {
    const availableUnits = units.filter(
        (x) => x.productId === productId && x.status === "available",
    );

    const result: ConditionPrice[] = [];

    for (const condition of conditionOrder) {
        const unitsForCondition = availableUnits.filter(
            (x) => x.condition === condition,
        );
        if (unitsForCondition.length === 0) continue;

        const firstUnit = unitsForCondition[0];

        const hasConflictingPrices = unitsForCondition.some(
            (x) =>
                x.priceCents !== firstUnit.priceCents ||
                x.currency !== firstUnit.currency,
        );

        if (hasConflictingPrices) {
            throw new Error(
                `Conflicting prices for ${productId}: ${condition}`,
            );
        }

        result.push({
            condition,
            priceCents: firstUnit.priceCents,
            currency: firstUnit.currency,
        });
    }

    return result;
}
