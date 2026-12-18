"use client";

import { inventory } from "@/features/catalog/fixtures/inventory-units";
import { products } from "@/features/catalog/fixtures/products";
import { conditionLabels } from "@/features/catalog/utils/condition-labels";
import { useAppSelector } from "@/store/hooks";
import { formatUsdFromCents } from "@/utils";
import Link from "next/link";

const unitsById = new Map(inventory.map((unit) => [unit.id, unit]));
const productsById = new Map(products.map((product) => [product.id, product]));

export default function CartItems() {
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

    return (
        <ul className="mt-4 divide-y">
            {items.map(({ unit, product }) => (
                <li className="py-3" key={unit.id}>
                    <h2 className="font-medium">{product.name}</h2>
                    <p>{conditionLabels[unit.condition]}</p>
                    <p>{formatUsdFromCents(unit.priceCents)}</p>
                </li>
            ))}
        </ul>
    );
}
