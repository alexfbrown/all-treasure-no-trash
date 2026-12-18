"use client";

import { useAppSelector } from "@/store/hooks";
import Link from "next/link";

export default function CartCount() {
    const count = useAppSelector((state) => state.cart.unitIds.length);

    return (
        <Link href="/cart" aria-label={`Cart (${count})`}>
            <span role="status">Cart ({count})</span>
        </Link>
    );
}
