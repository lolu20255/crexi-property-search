import { BadRequestException } from '@nestjs/common';
import { MAX_PAGE_SIZE, PropertySearchQuery } from '@crexi/shared/models';
import { desc, SQL } from 'drizzle-orm';
import { properties } from '../../db/schema';

export const MAX_PAGE = 10_000; // Far past any real result set; keeps OFFSET a small safe integer for SQLite.

/**
 * Pages below 1 and out-of-range page sizes are clamped, because they are harmless typos.
 * An absurd page is rejected instead: it can only come from a crafted URL and would overflow the OFFSET.
 * A page simply past the last row stays valid and returns no items with the real total.
 */
export function normalizeSearchQuery(page: number, pageSize: number): PropertySearchQuery {
    assertSanePage(page);
    return {
        page: Math.max(1, page),
        pageSize: Math.min(MAX_PAGE_SIZE, Math.max(1, pageSize)),
    };
}

function assertSanePage(page: number): void {
    if (!Number.isSafeInteger(page) || page > MAX_PAGE) {
        throw new BadRequestException(`page must be an integer no greater than ${MAX_PAGE}`);
    }
}

/** Newest first; id breaks ties so pages never overlap or skip rows. Task 3 makes this follow the query's sort. */
export function buildOrderBy(): SQL[] {
    return [desc(properties.listedAt), desc(properties.id)];
}
