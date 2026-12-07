import { useReducer } from "react";
import type { Product, ProductCategory } from "../types/product";
import type { ConditionGrade, InventoryUnit } from "../types/inventory-unit";
import { getConditionPrices } from "../utils/condition-prices";

export type CategoryFilter = ProductCategory | "all";
export type ConditionFilter = "all" | "used" | ConditionGrade;

type FilterState = {
    query: string;
    category: CategoryFilter;
    condition: ConditionFilter;
};

const initialState: FilterState = {
    query: "",
    category: "all",
    condition: "all",
};

type FilterAction =
    | { type: "queryChanged"; query: string }
    | { type: "categoryChanged"; category: CategoryFilter }
    | { type: "conditionChanged"; condition: ConditionFilter }
    | { type: "filtersReset" };

function filterReducer(state: FilterState, action: FilterAction): FilterState {
    switch (action.type) {
        case "queryChanged":
            return { ...state, query: action.query };
        case "categoryChanged":
            return { ...state, category: action.category };
        case "conditionChanged":
            return { ...state, condition: action.condition };
        case "filtersReset":
            return initialState;
    }
}

export function useCatalogFilters(
    products: Product[],
    inventory: InventoryUnit[],
) {
    const [state, dispatch] = useReducer(filterReducer, initialState);
    const { query, category, condition } = state;

    const catalogRows = products.map((product) => ({
        product,
        conditionPrices: getConditionPrices(product.id, inventory),
    }));

    const normalizedQuery = query.trim().toLowerCase();

    const filteredRows = catalogRows.filter((catalog) => {
        const matchesSearch = catalog.product.name
            .toLowerCase()
            .includes(normalizedQuery);
        const matchesCategory =
            catalog.product.category === category || category === "all";
        const matchesCondition =
            condition === "all" ||
            catalog.conditionPrices.some(({ condition: grade }) =>
                condition === "used" ? grade !== "new" : grade === condition,
            );

        return matchesSearch && matchesCategory && matchesCondition;
    });

    function setQuery(query: string) {
        dispatch({ type: "queryChanged", query });
    }

    function setCategory(category: CategoryFilter) {
        dispatch({ type: "categoryChanged", category });
    }

    function setCondition(condition: ConditionFilter) {
        dispatch({ type: "conditionChanged", condition });
    }

    const resetFilters = () => {
        dispatch({ type: "filtersReset" });
    };

    return {
        query,
        setQuery,
        category,
        setCategory,
        condition,
        setCondition,
        filteredRows,
        resetFilters,
    };
}
