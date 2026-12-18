"use client";

import { useEffect, useState, type ReactNode } from "react";
import { startCartPersistence } from "@/features/cart/cartPersistence";
import { Provider } from "react-redux";
import { makeStore } from "./store";

export default function StoreProvider({ children }: { children: ReactNode }) {
    const [store] = useState(makeStore);

    useEffect(() => startCartPersistence(store), [store]);

    return <Provider store={store}>{children}</Provider>;
}
