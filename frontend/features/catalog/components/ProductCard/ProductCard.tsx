import type { Product } from "../../types/product";

type ProductCardProps = {
    product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <article className="h-full rounded-lg border border-gray-300 p-6">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>{product.category}</p>
        </article>
    );
}
