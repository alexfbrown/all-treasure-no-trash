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
        cartRestored(state, action: PayloadAction<CartState["unitIds"]>) {
            state.unitIds = [...new Set([...action.payload, ...state.unitIds])];
        },
        unitAdded(state, action: PayloadAction<InventoryUnit["id"]>) {
            if (!state.unitIds.find((x) => x === action.payload)) {
                state.unitIds.push(action.payload);
            }
        },
    },
});

export const { cartRestored, unitAdded } = cartSlice.actions;
export default cartSlice.reducer;
