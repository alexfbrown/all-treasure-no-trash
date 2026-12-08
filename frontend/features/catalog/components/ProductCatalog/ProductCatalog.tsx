"use client";

import ProductCard from "../ProductCard/ProductCard";
import { getConditionPrices } from "../../utils/condition-prices";
import { useCatalogFilters } from "../../hooks/useCatalogFilters";
import type {
    CategoryFilter,
    ConditionFilter,
} from "../../hooks/useCatalogFilters";

import type { Product } from "../../types/product";
import { usedGrades, type InventoryUnit } from "../../types/inventory-unit";
import { useRef } from "react";
import { conditionLabels } from "../../utils/condition-labels";

type ProductCatalogProps = {
    products: Product[];
    inventory: InventoryUnit[];
};

const categoryOptions: { value: CategoryFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "game", label: "Games" },
    { value: "electronic", label: "Electronics" },
    { value: "gadget", label: "Gadgets" },
];

const conditionOptions: { value: ConditionFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "new", label: conditionLabels.new },
    { value: "used", label: "Any used" },
    ...usedGrades.map((grade) => ({
        value: grade,
        label: conditionLabels[grade],
    })),
];

export default function ProductCatalog({
    products,
    inventory,
}: ProductCatalogProps) {
    const {
        query,
        setQuery,
        category,
        setCategory,
        condition,
        setCondition,
        filteredRows,
        resetFilters,
    } = useCatalogFilters(products, inventory);

    const handleClearFilters = () => {
        resetFilters();
        searchInputRef.current?.focus();
    };

    const searchInputRef = useRef<HTMLInputElement>(null);

    return (
        <>
            <div className="mt-6 max-w-md">
                <label htmlFor="catalog-search" className="block font-medium">
                    Search products
                </label>
                <input
                    ref={searchInputRef}
                    id="catalog-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by product name"
                    className="mt-2 w-full rounded-lg border border-gray-400 bg-transparent px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                />
            </div>

            <div
                role="group"
                aria-label="Filter by category"
                className="mt-4 flex flex-wrap gap-2"
            >
                Category:
                {categoryOptions.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        aria-pressed={category === option.value}
                        onClick={() => setCategory(option.value)}
                        className={`rounded-lg border px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                            category === option.value
                                ? "bg-blue-700 text-white"
                                : "bg-transparent"
                        }`}
                    >
                        {option.label}
                    </button>
                ))}
            </div>

            <div
                role="group"
                aria-label="Filter by condition"
                className="mt-4 flex flex-wrap gap-2"
            >
                Condition:
                {conditionOptions.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        aria-pressed={condition === option.value}
                        onClick={() => setCondition(option.value)}
                        className={`rounded-lg border px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                            condition === option.value
                                ? "bg-blue-700 text-white"
                                : "bg-transparent"
                        }`}
                    >
                        {option.label}
                    </button>
                ))}
            </div>

            <button
                type="button"
                onClick={handleClearFilters}
                className={`rounded-lg border px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 `}
            >
                Reset Filters
            </button>

            <p role="status" className="mt-4">
                {filteredRows.length === 0
                    ? "No products found"
                    : `${filteredRows.length} ${filteredRows.length === 1 ? "product" : "products"} found`}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredRows.map(({ product, conditionPrices }) => {
                    return (
                        <ProductCard
                            key={product.id}
                            product={product}
                            conditionPrices={conditionPrices}
                        />
                    );
                })}
            </div>
        </>
    );
}
