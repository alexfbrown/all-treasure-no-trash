"use client";

import { inventory } from "@/features/catalog/fixtures/inventory-units";
import { products } from "@/features/catalog/fixtures/products";
import { conditionLabels } from "@/features/catalog/utils/condition-labels";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { formatUsdFromCents } from "@/utils";
import Link from "next/link";
import { unitRemoved } from "./cartSlice";

const unitsById = new Map(inventory.map((unit) => [unit.id, unit]));
const productsById = new Map(products.map((product) => [product.id, product]));

export default function CartItems() {
    const dispatch = useAppDispatch();
    const unitIds = useAppSelector((state) => state.cart.unitIds);
    const items = unitIds.flatMap((unitId) => {
        const unit = unitsById.get(unitId);
        const product = unit && productsById.get(unit.productId);
        return unit && product ? [{ unit, product }] : [];
    });

    if (items.length === 0) {
        return (
            <div className="mt-4">
                <p>Your cart is empty.</p>
                <Link className="underline" href="/products">
                    Browse products
                </Link>
            </div>
        );
    }

    const subtotalCents = items.reduce(
        (subtotal, { unit }) => subtotal + unit.priceCents,
        0,
    );

    return (
        <div className="mt-4 max-w-2xl">
            <ul className="divide-y">
                {items.map(({ unit, product }) => {
                    const condition = conditionLabels[unit.condition];
                    const price = formatUsdFromCents(unit.priceCents);

                    return (
                        <li
                            className="flex flex-wrap items-center justify-between gap-3 py-3"
                            key={unit.id}
                        >
                            <div>
                                <h2 className="font-medium">{product.name}</h2>
                                <p>{condition}</p>
                                <p>{price}</p>
                            </div>
                            <button
                                type="button"
                                className="min-h-11 rounded border px-3 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                                aria-label={`Remove ${product.name}, ${condition}, ${price}`}
                                onClick={() => dispatch(unitRemoved(unit.id))}
                            >
                                Remove
                            </button>
                        </li>
                    );
                })}
            </ul>
            <p className="border-t pt-3 font-semibold">
                Subtotal {formatUsdFromCents(subtotalCents)}
            </p>
        </div>
    );
}
