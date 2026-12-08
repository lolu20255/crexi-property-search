import type { PropertyType } from '../../../../libs/shared/models/src';

export interface SeedCity {
    city: string;
    state: string;
    zipPrefix: string;
    latitude: number;
    longitude: number;
}

export type NumberRange = readonly [min: number, max: number];

export interface TypeProfile {
    namePatterns: readonly string[]; // Tokens: {street}, {landmark}, {city}.
    buildingSqft: NumberRange | null; // Null for land, which has no improvements.
    pricePerSqft: NumberRange; // Per acre for land, per building sqft otherwise.
    lotAcres: NumberRange;
    sqftPerUnit: number | null; // Only multifamily (apartments) and hospitality (keys) report units.
    capRate: NumberRange | null; // Null for land, which produces no income.
    highlights: readonly string[];
}

export const SEED_CITIES: readonly SeedCity[] = [
    { city: 'Austin', state: 'TX', zipPrefix: '787', latitude: 30.2672, longitude: -97.7431 },
    { city: 'Dallas', state: 'TX', zipPrefix: '752', latitude: 32.7767, longitude: -96.797 },
    { city: 'Houston', state: 'TX', zipPrefix: '770', latitude: 29.7604, longitude: -95.3698 },
    { city: 'Phoenix', state: 'AZ', zipPrefix: '850', latitude: 33.4484, longitude: -112.074 },
    { city: 'Scottsdale', state: 'AZ', zipPrefix: '852', latitude: 33.4942, longitude: -111.9261 },
    { city: 'Los Angeles', state: 'CA', zipPrefix: '900', latitude: 34.0522, longitude: -118.2437 },
    { city: 'San Diego', state: 'CA', zipPrefix: '921', latitude: 32.7157, longitude: -117.1611 },
    { city: 'Irvine', state: 'CA', zipPrefix: '926', latitude: 33.6846, longitude: -117.8265 },
    { city: 'Sacramento', state: 'CA', zipPrefix: '958', latitude: 38.5816, longitude: -121.4944 },
    { city: 'Seattle', state: 'WA', zipPrefix: '981', latitude: 47.6062, longitude: -122.3321 },
    { city: 'Portland', state: 'OR', zipPrefix: '972', latitude: 45.5152, longitude: -122.6784 },
    { city: 'Denver', state: 'CO', zipPrefix: '802', latitude: 39.7392, longitude: -104.9903 },
    { city: 'Salt Lake City', state: 'UT', zipPrefix: '841', latitude: 40.7608, longitude: -111.891 },
    { city: 'Las Vegas', state: 'NV', zipPrefix: '891', latitude: 36.1699, longitude: -115.1398 },
    { city: 'Chicago', state: 'IL', zipPrefix: '606', latitude: 41.8781, longitude: -87.6298 },
    { city: 'Minneapolis', state: 'MN', zipPrefix: '554', latitude: 44.9778, longitude: -93.265 },
    { city: 'Columbus', state: 'OH', zipPrefix: '432', latitude: 39.9612, longitude: -82.9988 },
    { city: 'Nashville', state: 'TN', zipPrefix: '372', latitude: 36.1627, longitude: -86.7816 },
    { city: 'Atlanta', state: 'GA', zipPrefix: '303', latitude: 33.749, longitude: -84.388 },
    { city: 'Charlotte', state: 'NC', zipPrefix: '282', latitude: 35.2271, longitude: -80.8431 },
    { city: 'Raleigh', state: 'NC', zipPrefix: '276', latitude: 35.7796, longitude: -78.6382 },
    { city: 'Miami', state: 'FL', zipPrefix: '331', latitude: 25.7617, longitude: -80.1918 },
    { city: 'Tampa', state: 'FL', zipPrefix: '336', latitude: 27.9506, longitude: -82.4572 },
    { city: 'Orlando', state: 'FL', zipPrefix: '328', latitude: 28.5383, longitude: -81.3792 },
    { city: 'Boston', state: 'MA', zipPrefix: '021', latitude: 42.3601, longitude: -71.0589 },
    { city: 'New York', state: 'NY', zipPrefix: '100', latitude: 40.7128, longitude: -74.006 },
];

export const STREET_NAMES: readonly string[] = [
    'Main Street', 'Maple Street', 'Oak Avenue', 'Commerce Drive', 'Industrial Parkway', 'Market Street',
    'Broadway', 'Park Avenue', 'Lakeshore Drive', 'Elm Street', 'Washington Boulevard', 'Center Street',
    'Highland Avenue', 'Riverside Drive', 'Cedar Lane', 'Technology Way', 'Gateway Boulevard', 'Pine Street',
    'Harbor Drive', 'Sunset Boulevard', 'Airport Road', 'Logistics Court', 'Madison Avenue', 'Franklin Street',
];

export const LANDMARKS: readonly string[] = [
    'Oak Park', 'Riverside', 'Lakeview', 'Cedar Ridge', 'Harbor Point', 'Willow Creek', 'Stonebridge',
    'Westgate', 'Northpoint', 'Summit Hills', 'Meadowbrook', 'Crossroads', 'Eastlake', 'Pinecrest',
];

export const TYPE_PROFILES: Record<PropertyType, TypeProfile> = {
    office: {
        namePatterns: ['{landmark} Corporate Center', '{street} Office Tower', '{landmark} Executive Plaza'],
        buildingSqft: [8_000, 250_000], pricePerSqft: [180, 520], lotAcres: [0.5, 12], sqftPerUnit: null,
        capRate: [6, 8.5],
        highlights: ['Class A finishes and on-site structured parking', 'Flexible floor plates for multi-tenant use'],
    },
    retail: {
        namePatterns: ['{street} Retail Plaza', '{landmark} Shopping Center', '{landmark} Marketplace'],
        buildingSqft: [4_000, 180_000], pricePerSqft: [150, 450], lotAcres: [0.4, 20], sqftPerUnit: null,
        capRate: [5.5, 8],
        highlights: ['High-visibility frontage with strong daily traffic counts', 'National credit anchor tenants'],
    },
    industrial: {
        namePatterns: ['{street} Industrial Center', '{landmark} Logistics Park', '{landmark} Distribution Center'],
        buildingSqft: [15_000, 600_000], pricePerSqft: [80, 220], lotAcres: [1.5, 45], sqftPerUnit: null,
        capRate: [4.75, 7],
        highlights: ['32-foot clear heights with dock-high loading', 'Immediate access to interstate corridors'],
    },
    multifamily: {
        namePatterns: ['The Residences at {landmark}', '{landmark} Apartments', '{street} Lofts'],
        buildingSqft: [20_000, 400_000], pricePerSqft: [150, 400], lotAcres: [0.8, 18], sqftPerUnit: 900,
        capRate: [4.5, 6.5],
        highlights: ['Renovated units with in-suite laundry', 'Resort-style pool and fitness amenities'],
    },
    land: {
        namePatterns: ['{landmark} Development Site', '{street} Land Parcel', '{landmark} Acreage'],
        buildingSqft: null, pricePerSqft: [40_000, 450_000], lotAcres: [1, 80], sqftPerUnit: null,
        capRate: null,
        highlights: ['Entitled for mixed commercial development', 'Utilities available at the property line'],
    },
    hospitality: {
        namePatterns: ['{landmark} Inn & Suites', 'Hotel {landmark}', '{city} {landmark} Resort'],
        buildingSqft: [25_000, 300_000], pricePerSqft: [160, 480], lotAcres: [1, 25], sqftPerUnit: 550,
        capRate: [6.5, 9.5],
        highlights: ['Recently completed brand-mandated PIP', 'Walking distance to the convention district'],
    },
    mixed_use: {
        namePatterns: ['{street} Commons', '{landmark} Village', '{landmark} Town Center'],
        buildingSqft: [10_000, 220_000], pricePerSqft: [170, 480], lotAcres: [0.5, 10], sqftPerUnit: null,
        capRate: [5.25, 7.5],
        highlights: ['Ground-floor retail beneath residential and office space', 'Walkable, transit-served location'],
    },
};
