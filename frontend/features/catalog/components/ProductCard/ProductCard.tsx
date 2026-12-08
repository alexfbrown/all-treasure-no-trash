import type { Product } from "../../types/product";
import Link from "next/link";
import type { ConditionPrice } from "../../utils/condition-prices";
import { conditionLabels } from "../../utils/condition-labels";
import { formatUsdFromCents } from "@/utils";

type ProductCardProps = {
    product: Product;
    conditionPrices: ConditionPrice[];
};

export default function ProductCard({
    product,
    conditionPrices,
}: ProductCardProps) {
    return (
        <article className="h-full">
            <Link
                href={`/products/${product.slug}`}
                aria-labelledby={`product-title-${product.id}`}
                className="block h-full rounded-lg border border-gray-300 p-6 hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
                <h2 id={`product-title-${product.id}`}>{product.name}</h2>
                <p>{product.description}</p>
                <p>{product.category}</p>

                {conditionPrices.length === 0 ? (
                    <p>Out of Stock</p>
                ) : (
                    conditionPrices.map((conditionPrice) => (
                        <p key={conditionPrice.condition}>
                            {conditionLabels[conditionPrice.condition]}{" "}
                            {formatUsdFromCents(conditionPrice.priceCents)}
                        </p>
                    ))
                )}
            </Link>
        </article>
    );
}
