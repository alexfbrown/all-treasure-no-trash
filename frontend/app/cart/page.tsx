import CartItems from "@/features/cart/CartItems";

export default function CartPage() {
    return (
        <main className="px-6 py-4">
            <h1 className="text-2xl font-semibold">Shopping cart</h1>
            <CartItems />
        </main>
    );
}
