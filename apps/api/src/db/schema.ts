import { relations } from 'drizzle-orm';
import { index, integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';
// Relative path on purpose: drizzle-kit and ts-node (seed) load this file without tsconfig path aliases.
import { PROPERTY_STATUSES, PROPERTY_TYPES } from '../../../../libs/shared/models/src';

export const properties = sqliteTable(
    'properties',
    {
        id: integer('id').primaryKey({ autoIncrement: true }),
        name: text('name').notNull(),
        address: text('address').notNull(),
        city: text('city').notNull(),
        state: text('state', { length: 2 }).notNull(),
        zip: text('zip').notNull(),
        propertyType: text('property_type', { enum: PROPERTY_TYPES }).notNull(),
        status: text('status', { enum: PROPERTY_STATUSES }).notNull(),
        price: integer('price'),
        description: text('description').notNull(),
        latitude: real('latitude').notNull(),
        longitude: real('longitude').notNull(),
        buildingSqft: integer('building_sqft'),
        lotAcres: real('lot_acres'),
        yearBuilt: integer('year_built'),
        units: integer('units'),
        capRate: real('cap_rate'),
        noi: integer('noi'),
        listedAt: integer('listed_at', { mode: 'timestamp' }).notNull(),
    },
    (table) => [
        index('properties_property_type_idx').on(table.propertyType),
        index('properties_price_idx').on(table.price),
        index('properties_state_idx').on(table.state),
        index('properties_listed_at_idx').on(table.listedAt),
    ],
);

export const propertyImages = sqliteTable(
    'property_images',
    {
        id: integer('id').primaryKey({ autoIncrement: true }),
        propertyId: integer('property_id')
            .notNull()
            .references(() => properties.id, { onDelete: 'cascade' }),
        url: text('url').notNull(),
        sortOrder: integer('sort_order').notNull(),
    },
    (table) => [index('property_images_property_sort_idx').on(table.propertyId, table.sortOrder)],
);

export const propertiesRelations = relations(properties, ({ many }) => ({
    images: many(propertyImages),
}));

export const propertyImagesRelations = relations(propertyImages, ({ one }) => ({
    property: one(properties, {
        fields: [propertyImages.propertyId],
        references: [properties.id],
    }),
}));

export type PropertyRow = typeof properties.$inferSelect;
export type NewPropertyRow = typeof properties.$inferInsert;
export type PropertyImageRow = typeof propertyImages.$inferSelect;
export type NewPropertyImageRow = typeof propertyImages.$inferInsert;
