import { Property, PropertyImage, PropertySummary } from '@crexi/shared/models';
import { PropertyRow } from '../../db/schema';

export type PropertySummaryRow = PropertyRow & { thumbnailUrl: string | null };

export function toPropertySummary(row: PropertySummaryRow): PropertySummary {
    return {
        id: row.id,
        name: row.name,
        address: row.address,
        city: row.city,
        state: row.state,
        zip: row.zip,
        propertyType: row.propertyType,
        price: row.price,
        thumbnailUrl: row.thumbnailUrl,
        listedAt: row.listedAt.toISOString(),
    };
}

export function toProperty(row: PropertyRow, images: PropertyImage[]): Property {
    return {
        ...toPropertySummary({ ...row, thumbnailUrl: images[0]?.url ?? null }),
        description: row.description,
        status: row.status,
        latitude: row.latitude,
        longitude: row.longitude,
        buildingSqft: row.buildingSqft,
        lotAcres: row.lotAcres,
        yearBuilt: row.yearBuilt,
        units: row.units,
        capRate: row.capRate,
        noi: row.noi,
        images,
    };
}
