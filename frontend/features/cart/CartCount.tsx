"use client";

import { useAppSelector } from "@/store/hooks";

export default function CartCount() {
    const count = useAppSelector((state) => state.cart.unitIds.length);

    return <span role="status">Cart ({count})</span>;
}
