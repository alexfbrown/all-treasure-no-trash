import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { InventoryUnit } from "../catalog/types/inventory-unit";

type CartState = {
    unitIds: InventoryUnit["id"][];
};

const initialState: CartState = { unitIds: [] };

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        unitAdded(state, action: PayloadAction<InventoryUnit["id"]>) {
            if (!state.unitIds.find((x) => x === action.payload)) {
                state.unitIds.push(action.payload);
            }
        },
    },
});

export const { unitAdded } = cartSlice.actions;
export default cartSlice.reducer;
