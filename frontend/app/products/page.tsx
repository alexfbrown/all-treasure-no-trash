import ProductCatalog from "@/features/catalog/components/ProductCatalog/ProductCatalog";
import { products } from "@/features/catalog/fixtures/products";
import { inventory } from "@/features/catalog/fixtures/inventory-units";

export default function ProductsPage() {
    return (
        <main className="mx-auto max-w-5xl px-6 py-12">
            <p>Very, very rough draft. Still under construction.</p>
            <h1 className="text-3xl font-bold">Products</h1>
            <ProductCatalog products={products} inventory={inventory} />
        </main>
    );
}
