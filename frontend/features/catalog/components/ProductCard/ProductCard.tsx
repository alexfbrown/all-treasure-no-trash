import type { Product } from "../../types/product";
import type { ConditionPrice } from "../../utils/condition-prices";
import { formatUsdFromCents } from "@/utils";

type ProductCardProps = {
    product: Product;
    conditionPrices: ConditionPrice[];
};

const conditionLabels: Record<ConditionPrice["condition"], string> = {
    new: "New",
    like_new: "Used · Like New",
    good: "Used · Good",
    fair: "Used · Fair",
};

export default function ProductCard({
    product,
    conditionPrices,
}: ProductCardProps) {
    return (
        <article className="h-full rounded-lg border border-gray-300 p-6">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>{product.category}</p>

            {conditionPrices.length === 0 ? (
                <p>Out of Stock</p>
            ) : (
                conditionPrices.map((conditionPrice) => (
                    <p key={conditionPrice.condition}>
                        {`
                            ${conditionLabels[conditionPrice.condition]}{" "}
                            ${formatUsdFromCents(conditionPrice.priceCents)}
                        `}
                    </p>
                ))
            )}
        </article>
    );
}
