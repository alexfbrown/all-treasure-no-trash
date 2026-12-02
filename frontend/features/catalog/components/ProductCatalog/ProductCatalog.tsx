"use client";

import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import { getConditionPrices } from "../../utils/condition-prices";

import type { Product } from "../../types/product";
import type { InventoryUnit } from "../../types/inventory-unit";

type ProductCatalogProps = {
    products: Product[];
    inventory: InventoryUnit[];
};

export default function ProductCatalog({
    products,
    inventory,
}: ProductCatalogProps) {
    const [query, setQuery] = useState("");

    // Results are derived from props and state, rather than stored separately.
    const normalizedQuery = query.trim().toLowerCase();
    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(normalizedQuery),
    );

    return (
        <>
            <div className="mt-6 max-w-md">
                <label htmlFor="catalog-search" className="block font-medium">
                    Search products
                </label>
                <input
                    id="catalog-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by product name"
                    className="mt-2 w-full rounded-lg border border-gray-400 bg-transparent px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                />
            </div>

            <p role="status" className="mt-4">
                {filteredProducts.length === 0
                    ? "No products found"
                    : `${filteredProducts.length} ${filteredProducts.length === 1 ? "product" : "products"} found`}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        conditionPrices={getConditionPrices(
                            product.id,
                            inventory,
                        )}
                    />
                ))}
            </div>
        </>
    );
}
