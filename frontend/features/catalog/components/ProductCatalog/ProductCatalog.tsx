"use client";

import ProductCard from "../ProductCard/ProductCard";
import { conditionLabels } from "../../utils/condition-labels";
import { usedGrades } from "../../types/inventory-unit";
import { useCatalogFilters } from "../../hooks/useCatalogFilters";
import type {
    CategoryFilter,
    ConditionFilter,
} from "../../hooks/useCatalogFilters";

import type { Product } from "../../types/product";
import type { InventoryUnit } from "../../types/inventory-unit";
import { useRef } from "react";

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
    { value: "all", label: "All conditions" },
    { value: "new", label: conditionLabels.new },
    { value: "used", label: "Any used" },
    ...usedGrades.map((grade) => ({
        value: grade,
        label: conditionLabels[grade],
    })),
];

type FilterGroupProps<Value extends string> = {
    label: string;
    options: { value: Value; label: string }[];
    selected: Value;
    onSelect: (value: Value) => void;
};

function FilterGroup<Value extends string>({
    label,
    options,
    selected,
    onSelect,
}: FilterGroupProps<Value>) {
    return (
        <div
            role="group"
            aria-label={`Filter by ${label.toLowerCase()}`}
            className="mt-4 flex flex-wrap gap-2"
        >
            {label}:
            {options.map((option) => {
                const isSelected = selected === option.value;
                return (
                    <button
                        key={option.value}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelect(option.value)}
                        className={`rounded-lg border px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                            isSelected
                                ? "bg-blue-700 text-white"
                                : "bg-transparent"
                        }`}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}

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

            <FilterGroup
                label="Category"
                options={categoryOptions}
                selected={category}
                onSelect={setCategory}
            />
            <FilterGroup
                label="Condition"
                options={conditionOptions}
                selected={condition}
                onSelect={setCondition}
            />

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
                {filteredRows.map(({ product, conditionPrices }) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        conditionPrices={conditionPrices}
                    />
                ))}
            </div>
        </>
    );
}
