"use client";

import type { InventoryUnit } from "@/features/catalog/types/inventory-unit";
import { useAppDispatch } from "@/store/hooks";
import { unitAdded } from "./cartSlice";

export default function AddToCartButton({
    unitId,
}: {
    unitId: InventoryUnit["id"];
}) {
    const dispatch = useAppDispatch();

    return (
        <button type="button" onClick={() => dispatch(unitAdded(unitId))}>
            Add to cart
        </button>
    );
}
