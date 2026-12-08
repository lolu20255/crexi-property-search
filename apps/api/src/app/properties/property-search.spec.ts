import { BadRequestException } from '@nestjs/common';
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from '@crexi/shared/models';
import { describe, expect, it } from 'vitest';
import { MAX_PAGE, normalizeSearchQuery } from './property-search';

describe('normalizeSearchQuery', () => {
    it('keeps the defaults the controller passes when no params are given', () => {
        expect(normalizeSearchQuery(1, DEFAULT_PAGE_SIZE)).toEqual({ page: 1, pageSize: DEFAULT_PAGE_SIZE });
    });

    it('passes a normal page through unchanged', () => {
        expect(normalizeSearchQuery(3, 10)).toEqual({ page: 3, pageSize: 10 });
    });

    it('clamps a page size below 1 up to 1', () => {
        expect(normalizeSearchQuery(1, 0).pageSize).toBe(1);
    });

    it('clamps a page size above the cap down to the cap', () => {
        expect(normalizeSearchQuery(1, 999).pageSize).toBe(MAX_PAGE_SIZE);
    });

    it('clamps a page below 1 up to 1', () => {
        expect(normalizeSearchQuery(0, 10).page).toBe(1);
        expect(normalizeSearchQuery(-5, 10).page).toBe(1);
    });

    it('accepts the maximum page, since a page past the last row is a valid empty result', () => {
        expect(normalizeSearchQuery(MAX_PAGE, 10).page).toBe(MAX_PAGE);
    });

    it('rejects a page above the maximum', () => {
        expect(() => normalizeSearchQuery(MAX_PAGE + 1, 10)).toThrow(BadRequestException);
    });

    it('rejects a page that is not a safe integer', () => {
        expect(() => normalizeSearchQuery(1e20, 10)).toThrow(BadRequestException);
        expect(() => normalizeSearchQuery(Number.NaN, 10)).toThrow(BadRequestException);
    });
});
