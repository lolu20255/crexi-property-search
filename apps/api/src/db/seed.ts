import { db } from './index';
import { NewPropertyImageRow, NewPropertyRow, properties, propertyImages } from './schema';
import { LANDMARKS, NumberRange, SEED_CITIES, STREET_NAMES, TYPE_PROFILES, TypeProfile } from './seed-data';
import { PROPERTY_TYPES, PropertyStatus, PropertyType } from '../../../../libs/shared/models/src';

const RANDOM_SEED = 20261208;
const PROPERTY_COUNT = 300;
const UNPRICED_RATIO = 0.08; // Share of "call for offers" listings with no asking price.
const LISTING_WINDOW_DAYS = 548; // About 18 months.
const MIN_IMAGES = 4;
const MAX_IMAGES = 6;
const COORDINATE_JITTER = 0.08; // Degrees, roughly 9 km, keeps listings inside the metro area.
const DAY_MS = 24 * 60 * 60 * 1000;
const DESCRIPTION_OPENINGS = [
    'A well-located {type} offering in {city}, positioned for long-term value.',
    'This {type} asset sits in one of the most active submarkets of {city}.',
    'A rare chance to acquire a {type} property in the heart of {city}.',
    'Institutional-quality {type} real estate with strong fundamentals in {city}.',
];

type Random = () => number;

/** Mulberry32: tiny deterministic PRNG so every seed run produces the same dataset. */
function createRandom(seed: number): Random {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
        mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
        return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
    };
}

function randomBetween(random: Random, [min, max]: NumberRange): number {
    return min + random() * (max - min);
}

/** Squaring the roll skews toward the low end: small assets are far more common than trophy ones. */
function randomSize(random: Random, [min, max]: NumberRange): number {
    return min + random() ** 2 * (max - min);
}

function randomInt(random: Random, range: NumberRange): number {
    return Math.floor(randomBetween(random, [range[0], range[1] + 1]));
}

function pick<T>(random: Random, items: readonly T[]): T {
    return items[Math.floor(random() * items.length)];
}

function roundTo(value: number, step: number): number {
    return Math.round(value / step) * step;
}

function pickStatus(random: Random): PropertyStatus {
    const roll = random();
    if (roll < 0.85) {
        return 'active';
    }
    return roll < 0.95 ? 'under_contract' : 'sold';
}

function buildName(random: Random, profile: TypeProfile, street: string, city: string): string {
    return pick(random, profile.namePatterns)
        .replace('{street}', street.replace(/ (Street|Avenue|Drive|Boulevard|Lane|Road|Court|Way)$/, ''))
        .replace('{landmark}', pick(random, LANDMARKS))
        .replace('{city}', city);
}

function buildDescription(random: Random, propertyType: PropertyType, profile: TypeProfile, city: string): string {
    const typeLabel = propertyType.replace('_', '-');
    const opening = pick(random, DESCRIPTION_OPENINGS).replace('{type}', typeLabel).replace('{city}', city);
    const highlight = `${pick(random, profile.highlights)}.`;
    const closing = profile.capRate
        ? 'Stabilized in-place income with upside through lease-up and rent growth.'
        : 'An opportunity for owner-users and developers seeking a foothold in a growing submarket.';
    return random() < 0.5 ? `${opening} ${highlight}` : `${opening} ${highlight} ${closing}`;
}

interface Financials {
    value: number;
    capRate: number | null;
    noi: number | null;
}

function buildFinancials(random: Random, profile: TypeProfile, sizeBasis: number): Financials {
    const value = roundTo(sizeBasis * randomBetween(random, profile.pricePerSqft), 5_000);
    if (!profile.capRate) {
        return { value, capRate: null, noi: null };
    }
    const capRate = Math.round(randomBetween(random, profile.capRate) * 100) / 100;
    return { value, capRate, noi: Math.round((value * capRate) / 100) };
}

interface Location {
    address: string;
    city: string;
    state: string;
    zip: string;
    latitude: number;
    longitude: number;
}

function buildLocation(random: Random, street: string): Location {
    const seedCity = pick(random, SEED_CITIES);
    const jitter = () => Math.round(randomBetween(random, [-COORDINATE_JITTER, COORDINATE_JITTER]) * 1e6) / 1e6;
    return {
        address: `${randomInt(random, [100, 9899])} ${street}`,
        city: seedCity.city,
        state: seedCity.state,
        zip: `${seedCity.zipPrefix}${String(randomInt(random, [1, 99])).padStart(2, '0')}`,
        latitude: Math.round((seedCity.latitude + jitter()) * 1e6) / 1e6,
        longitude: Math.round((seedCity.longitude + jitter()) * 1e6) / 1e6,
    };
}

interface Specs {
    buildingSqft: number | null;
    lotAcres: number;
    units: number | null;
    yearBuilt: number | null;
}

function buildSpecs(random: Random, profile: TypeProfile): Specs {
    const lotAcres = Math.round(randomSize(random, profile.lotAcres) * 100) / 100;
    if (!profile.buildingSqft) {
        return { buildingSqft: null, lotAcres, units: null, yearBuilt: null };
    }
    const buildingSqft = roundTo(randomSize(random, profile.buildingSqft), 100);
    const units = profile.sqftPerUnit ? Math.max(1, Math.round(buildingSqft / profile.sqftPerUnit)) : null;
    return { buildingSqft, lotAcres, units, yearBuilt: randomInt(random, [1965, 2024]) };
}

function buildProperty(random: Random, id: number, now: number): NewPropertyRow {
    const propertyType = pick(random, PROPERTY_TYPES);
    const profile = TYPE_PROFILES[propertyType];
    const street = pick(random, STREET_NAMES);
    const location = buildLocation(random, street);
    const specs = buildSpecs(random, profile);
    const financials = buildFinancials(random, profile, specs.buildingSqft ?? specs.lotAcres);
    return {
        id,
        name: buildName(random, profile, street, location.city),
        ...location,
        ...specs,
        propertyType,
        status: pickStatus(random),
        price: random() < UNPRICED_RATIO ? null : financials.value,
        capRate: financials.capRate,
        noi: financials.noi,
        description: buildDescription(random, propertyType, profile, location.city),
        listedAt: new Date(now - Math.floor(random() * LISTING_WINDOW_DAYS * DAY_MS)),
    };
}

function buildImages(random: Random, propertyId: number): NewPropertyImageRow[] {
    const imageCount = randomInt(random, [MIN_IMAGES, MAX_IMAGES]);
    return Array.from({ length: imageCount }, (_, sortOrder) => ({
        propertyId,
        url: `https://picsum.photos/seed/crx-${propertyId}-${sortOrder}/800/600`,
        sortOrder,
    }));
}

function seed(): void {
    const random = createRandom(RANDOM_SEED);
    const now = Date.now(); // Listing dates stay relative to the run so the data always looks recent.
    const propertyRows = Array.from({ length: PROPERTY_COUNT }, (_, index) => buildProperty(random, index + 1, now));
    const imageRows = propertyRows
        .flatMap((property) => buildImages(random, property.id as number))
        .map((image, index) => ({ ...image, id: index + 1 })); // Explicit ids keep re-seeds identical.
    db.transaction((tx) => {
        tx.delete(propertyImages).run();
        tx.delete(properties).run();
        tx.insert(properties).values(propertyRows).run();
        tx.insert(propertyImages).values(imageRows).run();
    });
    const unpricedCount = propertyRows.filter((property) => property.price === null).length;
    console.log(`Seeded ${propertyRows.length} properties (${unpricedCount} unpriced) and ${imageRows.length} images.`);
}

seed();
