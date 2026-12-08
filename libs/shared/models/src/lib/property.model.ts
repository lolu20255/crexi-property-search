export const PROPERTY_TYPES = [
    'office',
    'retail',
    'industrial',
    'multifamily',
    'land',
    'hospitality',
    'mixed_use',
] as const;
export const PROPERTY_STATUSES = ['active', 'under_contract', 'sold'] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];
export type PropertyStatus = (typeof PROPERTY_STATUSES)[number];

/** Card-sized projection used by the search results. */
export interface PropertySummary {
    id: number;
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    propertyType: PropertyType;
    /** Asking price in whole US dollars; null when the listing is unpriced ("call for offers"). */
    price: number | null;
    thumbnailUrl: string | null;
    /** ISO 8601 timestamp. */
    listedAt: string;
}

export interface PropertyImage {
    id: number;
    url: string;
    sortOrder: number;
}

/** Full record used by the detail page and the chat bot context. */
export interface Property extends PropertySummary {
    description: string;
    status: PropertyStatus;
    latitude: number;
    longitude: number;
    buildingSqft: number | null;
    lotAcres: number | null;
    yearBuilt: number | null;
    units: number | null;
    /** Capitalization rate as a percentage, e.g. 6.25. */
    capRate: number | null;
    /** Net operating income in whole US dollars per year. */
    noi: number | null;
    images: PropertyImage[];
}
