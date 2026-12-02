export type ProductCategory = "game" | "electronic" | "gadget";

export type ProductImage = { url: string; alt: string };

type ProductBase = {
    id: string;
    slug: string;
    name: string;
    brand: string;
    description: string;
    category: ProductCategory;
    images: ProductImage[];
};

export type MonitorSpecifications = {
    screenSizeInches?: number;
    resolution?: { width: number; height: number };
    refreshRateHz?: number;
    panelType?: string;
    connections?: string[];
};

export type TvSpecifications = MonitorSpecifications & {
    displayTechnology?: string;
    smartPlatform?: string;
};

export type StorageSpecifications = {
    capacityGb?: number;
    driveType?: "hdd" | "ssd";
    placement?: "internal" | "external";
    interface?: string;
    compatibilityNotes?: string[];
};

export type AudioSpecifications = {
    formFactor?: "earbuds" | "over_ear" | "on_ear";
    connections?: string[];
    hasMicrophone?: boolean;
    batteryLifeHours?: number;
    waterResistanceRating?: string;
    supportsMultipoint?: boolean;
    hasActiveNoiseCancellation?: boolean;
};

export type GameSpecifications = {
    platform?: string;
    edition?: string;
    genre?: string;
};

export type PowerBankSpecifications = {
    capacityMah?: number;
    maxOutputWatts?: number;
    ports?: string[];
};

export type UsbHubSpecifications = {
    hostConnection?: string;
    ports?: string[];
    supportsDisplayOutput?: boolean;
};

export type ApplianceSpecifications = {
    capacityLiters?: number;
};

// productType selects the specification shape. Omitted facts mean unknown.
export type Product = ProductBase &
    (
        | { productType: "monitor"; specifications?: MonitorSpecifications }
        | { productType: "tv"; specifications?: TvSpecifications }
        | { productType: "storage"; specifications?: StorageSpecifications }
        | { productType: "audio"; specifications?: AudioSpecifications }
        | { productType: "game"; specifications?: GameSpecifications }
        | {
              productType: "power_bank";
              specifications?: PowerBankSpecifications;
          }
        | { productType: "usb_hub"; specifications?: UsbHubSpecifications }
        | { productType: "appliance"; specifications?: ApplianceSpecifications }
    );
