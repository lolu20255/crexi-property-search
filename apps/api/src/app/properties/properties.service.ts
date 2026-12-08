import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Paginated, Property, PropertySummary } from '@crexi/shared/models';
import { count, eq, getTableColumns, sql } from 'drizzle-orm';
import { AppDatabase } from '../../db';
import { DATABASE } from '../../db/database.module';
import { properties, propertyImages } from '../../db/schema';
import { toProperty, toPropertySummary } from './property.mapper';
import { buildOrderBy, PropertySearchQuery } from './property-search';

@Injectable()
export class PropertiesService {
    constructor(@Inject(DATABASE) private readonly db: AppDatabase) {}

    search(query: PropertySearchQuery): Paginated<PropertySummary> {
        const rows = this.db
            .select({ ...getTableColumns(properties), thumbnailUrl: this.thumbnailUrlColumn() })
            .from(properties)
            .orderBy(...buildOrderBy())
            .limit(query.pageSize)
            .offset((query.page - 1) * query.pageSize)
            .all();
        return {
            items: rows.map(toPropertySummary),
            total: this.countAll(),
            page: query.page,
            pageSize: query.pageSize,
        };
    }

    findById(id: number): Property {
        const row = this.db.query.properties
            .findFirst({
                where: eq(properties.id, id),
                with: {
                    images: {
                        columns: { id: true, url: true, sortOrder: true },
                        orderBy: (images, { asc }) => [asc(images.sortOrder), asc(images.id)],
                    },
                },
            })
            .sync();
        if (!row) {
            throw new NotFoundException(`Property ${id} not found`);
        }
        const { images, ...property } = row;
        return toProperty(property, images);
    }

    private countAll(): number {
        return this.db.select({ total: count() }).from(properties).get()?.total ?? 0;
    }

    /**
     * Correlated subquery: the first image by sort order is the card thumbnail.
     * The outer id is qualified by hand because Drizzle renders single-table select columns unqualified,
     * which inside the subquery would resolve to property_images.id instead.
     */
    private thumbnailUrlColumn() {
        const outerPropertyId = sql`${properties}.${sql.identifier(properties.id.name)}`;
        return sql<string | null>`(
            select ${propertyImages.url} from ${propertyImages}
            where ${propertyImages.propertyId} = ${outerPropertyId}
            order by ${propertyImages.sortOrder}, ${propertyImages.id}
            limit 1
        )`;
    }
}
