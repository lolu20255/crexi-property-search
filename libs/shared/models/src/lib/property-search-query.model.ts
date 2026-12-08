export const DEFAULT_PAGE_SIZE = 24;
export const MAX_PAGE_SIZE = 100;

/** Search request shared by the web client and the API. Task 3 adds sort and filter fields here. */
export interface PropertySearchQuery {
    /** 1-based page number. */
    page: number;
    pageSize: number;
}
