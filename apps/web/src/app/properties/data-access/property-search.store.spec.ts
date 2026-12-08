import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Paginated, PropertySummary } from '@crexi/shared/models';
import { Observable, of, Subject, throwError } from 'rxjs';
import { PropertiesApiService } from './properties-api.service';
import { PropertySearchStore } from './property-search.store';

const PROPERTY: PropertySummary = {
    id: 1,
    name: 'Harbor Point Plaza',
    address: '100 Main St',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
    propertyType: 'office',
    price: null,
    thumbnailUrl: null,
    listedAt: '2026-11-01T00:00:00.000Z',
};
const PAGE: Paginated<PropertySummary> = { items: [PROPERTY], total: 300, page: 1, pageSize: 24 };

describe('PropertySearchStore', () => {

    const search = vi.fn<() => Observable<Paginated<PropertySummary>>>();

    function createStore (): InstanceType<typeof PropertySearchStore> {

        TestBed.configureTestingModule({
            providers: [PropertySearchStore, { provide: PropertiesApiService, useValue: { search } }],
        });
        return TestBed.inject(PropertySearchStore);

    }

    beforeEach(() => search.mockReset());

    it('is loading until the first page arrives', () => {

        const response = new Subject<Paginated<PropertySummary>>();
        search.mockReturnValue(response);

        const store = createStore();
        expect(store.isLoading()).toBe(true);

        response.next(PAGE);
        expect(store.status()).toBe('loaded');
        expect(store.items()).toEqual([PROPERTY]);
        expect(store.total()).toBe(300);
        expect(store.hasResults()).toBe(true);

    });

    it('requests the first page with the default page size on init', () => {

        search.mockReturnValue(of(PAGE));

        createStore();

        expect(search).toHaveBeenCalledWith({ page: 1, pageSize: 24 });

    });

    it('flags an empty result set', () => {

        search.mockReturnValue(of({ ...PAGE, items: [], total: 0 }));

        const store = createStore();

        expect(store.isEmpty()).toBe(true);
        expect(store.isPageOutOfRange()).toBe(false);

    });

    it('flags a page past the end as out of range, not empty', () => {

        search.mockReturnValue(of({ ...PAGE, items: [], page: 99 }));

        const store = createStore();

        expect(store.isPageOutOfRange()).toBe(true);
        expect(store.isEmpty()).toBe(false);
        expect(store.hasResults()).toBe(false);

    });

    it('loads the first page with the current page size', () => {

        search.mockReturnValue(of({ ...PAGE, items: [], page: 99, pageSize: 12 }));
        const store = createStore();

        store.loadFirstPage();

        expect(search).toHaveBeenLastCalledWith({ page: 1, pageSize: 12 });

    });

    it('moves to the error state with a message when the request fails', () => {

        search.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 0 })));

        const store = createStore();

        expect(store.status()).toBe('error');
        expect(store.errorMessage()).toContain('could not reach the server');

    });

    it('retries on reload and recovers from an error', () => {

        search.mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 500 })));
        search.mockReturnValueOnce(of(PAGE));
        const store = createStore();
        expect(store.hasError()).toBe(true);

        store.reload();

        expect(search).toHaveBeenCalledTimes(2);
        expect(store.status()).toBe('loaded');
        expect(store.errorMessage()).toBeNull();

    });

});
