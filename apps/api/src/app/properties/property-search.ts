import { desc, SQL } from 'drizzle-orm';
import { properties } from '../../db/schema';

export const DEFAULT_PAGE_SIZE = 24;
export const MAX_PAGE_SIZE = 100;

/** Normalized search input. Task 3 extends this with sort and filter fields. */
export interface PropertySearchQuery {
    page: number;
    pageSize: number;
}

export function normalizeSearchQuery(page: number, pageSize: number): PropertySearchQuery {
    return {
        page: Math.max(1, page),
        pageSize: Math.min(MAX_PAGE_SIZE, Math.max(1, pageSize)),
    };
}

/** Newest first; id breaks ties so pages never overlap or skip rows. Task 3 makes this follow the query's sort. */
export function buildOrderBy(): SQL[] {
    return [desc(properties.listedAt), desc(properties.id)];
}
