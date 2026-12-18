import { inventory } from "@/features/catalog/fixtures/inventory-units";
import { cartRestored } from "./cartSlice";
import type { AppStore } from "@/store/store";

export const cartStorageKey = "atnt.cart.unitIds";
const knownUnitIds = new Set(inventory.map((unit) => unit.id));

export function startCartPersistence(store: AppStore) {
    try {
        const saved = window.localStorage.getItem(cartStorageKey);
        const unitIds: unknown = saved === null ? [] : JSON.parse(saved);
        if (Array.isArray(unitIds)) {
            store.dispatch(
                cartRestored(
                    unitIds.filter(
                        (id): id is string =>
                            typeof id === "string" && knownUnitIds.has(id),
                    ),
                ),
            );
        }
    } catch {
        // Storage can be blocked or contain invalid JSON.
    }

    let lastUnitIds = store.getState().cart.unitIds;

    // Subscribe only after restoration so the initial empty cart cannot overwrite it.
    return store.subscribe(() => {
        const { unitIds } = store.getState().cart;
        if (unitIds === lastUnitIds) return;
        lastUnitIds = unitIds;

        try {
            window.localStorage.setItem(cartStorageKey, JSON.stringify(unitIds));
        } catch {
            // Keep the in-memory cart usable when storage is unavailable.
        }
    });
}
