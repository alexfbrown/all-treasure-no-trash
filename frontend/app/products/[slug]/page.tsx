import AddToCartButton from "@/features/cart/AddToCartButton";
import { products } from "@/features/catalog/fixtures/products";
import { notFound } from "next/navigation";
import { inventory } from "@/features/catalog/fixtures/inventory-units";
import { conditionLabels } from "@/features/catalog/utils/condition-labels";
import { formatUsdFromCents } from "@/utils";

export function generateStaticParams() {
    return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const product = products.find((product) => {
        return product.slug === slug;
    });

    if (!product) {
        notFound();
    }

    const units = inventory.filter((unit) => {
        return unit.productId === product.id && unit.status === "available";
    });

    return (
        <main>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            {units.length === 0 ? (
                <p>Out of Stock</p>
            ) : (
                <ul>
                    {units.map((unit) => {
                        const accessoriesLine =
                            unit.includedAccessories.length > 0 ? (
                                <p>Includes: {unit.includedAccessories.join(", ")}</p>
                            ) : null;

                        return (
                            <li key={unit.id}>
                                {`${conditionLabels[unit.condition]}: ${formatUsdFromCents(unit.priceCents)}`}
                                <p>{unit.conditionNotes}</p>
                                {accessoriesLine}
                                <AddToCartButton unitId={unit.id} />
                            </li>
                        );
                    })}
                </ul>
            )}
        </main>
    );
}
