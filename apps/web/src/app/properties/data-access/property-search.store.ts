import { HttpErrorResponse } from '@angular/common/http';
import { computed, inject } from '@angular/core';
import { DEFAULT_PAGE_SIZE, Paginated, PropertySearchQuery, PropertySummary } from '@crexi/shared/models';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withComputed, withHooks, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { PropertiesApiService } from './properties-api.service';

const NETWORK_ERROR_MESSAGE = 'We could not reach the server. Check your connection and try again.';
const GENERIC_ERROR_MESSAGE = 'Something went wrong while loading properties. Please try again.';
const INITIAL_STATE: PropertySearchState = {
    items: [],
    total: 0,
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    status: 'idle',
    errorMessage: null,
};

export type PropertySearchStatus = 'idle' | 'loading' | 'loaded' | 'error';

export interface PropertySearchState {
    items: PropertySummary[];
    total: number;
    page: number;
    pageSize: number;
    status: PropertySearchStatus;
    errorMessage: string | null;
}

/** Search results state. Provide it at the page level so every visit starts from a fresh query. */
export const PropertySearchStore = signalStore(
    withState(INITIAL_STATE),
    withComputed(({ items, status, total }) => ({
        isLoading: computed(() => status() === 'loading'),
        hasError: computed(() => status() === 'error'),
        isEmpty: computed(() => status() === 'loaded' && total() === 0),
        isPageOutOfRange: computed(() => status() === 'loaded' && items().length === 0 && total() > 0),
        hasResults: computed(() => status() === 'loaded' && items().length > 0),
    })),
    withMethods((store, api = inject(PropertiesApiService)) => {

        const fetchPage = (query: PropertySearchQuery) => api.search(query).pipe(tapResponse({
            next: (result: Paginated<PropertySummary>) => patchState(store, toLoadedState(result)),
            error: (error: unknown) => patchState(store, { status: 'error', errorMessage: toErrorMessage(error) }),
        }));
        const load = rxMethod<PropertySearchQuery>(pipe(
            tap((query) => patchState(store, { ...query, status: 'loading', errorMessage: null })),
            switchMap(fetchPage)
        ));

        return {
            load,
            reload: () => load({ page: store.page(), pageSize: store.pageSize() }),
            loadFirstPage: () => load({ page: 1, pageSize: store.pageSize() }),
        };

    }),
    withHooks({
        onInit: (store) => store.reload(),
    })
);

function toLoadedState (result: Paginated<PropertySummary>): Partial<PropertySearchState> {

    return {
        items: result.items,
        total: result.total,
        page: result.page,
        pageSize: result.pageSize,
        status: 'loaded',
    };

}

function toErrorMessage (error: unknown): string {

    if (error instanceof HttpErrorResponse && error.status === 0) {

        return NETWORK_ERROR_MESSAGE;

    }
    return GENERIC_ERROR_MESSAGE;

}
