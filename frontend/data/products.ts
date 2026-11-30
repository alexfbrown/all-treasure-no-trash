import type { Product } from "@/types/product";

export const gta6: Product = {
    id: "123",
    name: "Grand Theft Auto 6",
    description: "Best selling form of entertainment of all time",
    category: "game",
};

export const ninjaAirfryer: Product = {
    id: "246",
    name: "Ninja Airfryer 2000",
    description:
        "The most elite form of cooking, while not knowing how to cook.",
    category: "electronic",
};

export const portableCharger: Product = {
    id: "369",
    name: "Anker Portable Charger 3250",
    description:
        "Power on the go. For when you forget to charge your phone before you leave home.",
    category: "gadget",
};

export const products: Product[] = [gta6, ninjaAirfryer, portableCharger];
