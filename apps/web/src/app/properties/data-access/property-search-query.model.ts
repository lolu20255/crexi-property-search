/** Query sent to the search endpoint. Task 3 adds sort and filter fields here. */
export interface PropertySearchQuery {
    /** 1-based page number. */
    page: number;
    pageSize: number;
}
