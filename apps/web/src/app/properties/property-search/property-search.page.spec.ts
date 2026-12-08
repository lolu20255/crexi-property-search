import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Paginated, PropertySummary } from '@crexi/shared/models';
import { NEVER, Observable, of, throwError } from 'rxjs';
import { PropertiesApiService } from '../data-access/properties-api.service';
import PropertySearchPage from './property-search.page';

const PROPERTY: PropertySummary = {
    id: 7,
    name: 'Harbor Point Plaza',
    address: '100 Main St',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
    propertyType: 'retail',
    price: 990000,
    thumbnailUrl: null,
    listedAt: '2026-11-01T00:00:00.000Z',
};

describe('PropertySearchPage', () => {

    const search = vi.fn<() => Observable<Paginated<PropertySummary>>>();

    function render (): HTMLElement {

        TestBed.configureTestingModule({
            imports: [PropertySearchPage],
            providers: [provideRouter([]), { provide: PropertiesApiService, useValue: { search } }],
        });
        const fixture = TestBed.createComponent(PropertySearchPage);
        fixture.detectChanges();
        return fixture.nativeElement as HTMLElement;

    }

    beforeEach(() => search.mockReset());

    it('renders the page heading above the results', () => {

        search.mockReturnValue(of({ items: [PROPERTY], total: 300, page: 1, pageSize: 24 }));

        const element = render();

        expect(element.querySelector('h1')?.textContent).toContain('Property Search');
        expect(element.querySelector('section h2')?.textContent).toContain('Search results');

    });

    it('renders the result count and one card per property', () => {

        search.mockReturnValue(of({ items: [PROPERTY], total: 300, page: 1, pageSize: 24 }));

        const element = render();

        expect(element.querySelector('[aria-live="polite"]')?.textContent).toContain('300 properties');
        expect(element.querySelectorAll('crx-property-card')).toHaveLength(1);

    });

    it('keeps the live region rendered but silent while loading', () => {

        search.mockReturnValue(NEVER);

        const liveRegion = render().querySelector('[aria-live="polite"]');

        expect(liveRegion).not.toBeNull();
        expect(liveRegion?.textContent?.trim()).toBe('');

    });

    it('renders an empty state when there are no listings', () => {

        search.mockReturnValue(of({ items: [], total: 0, page: 1, pageSize: 24 }));

        expect(render().textContent).toContain('No properties found');

    });

    it('offers the first page when the requested page is past the end', () => {

        search.mockReturnValue(of({ items: [], total: 300, page: 99, pageSize: 24 }));
        const element = render();
        const firstPageButton = element.querySelector<HTMLButtonElement>('[role="status"] button');

        firstPageButton?.click();

        expect(element.textContent).not.toContain('No properties found');
        expect(firstPageButton?.textContent).toContain('Go to first page');
        expect(search).toHaveBeenLastCalledWith({ page: 1, pageSize: 24 });

    });

    it('renders an error with a retry button that reloads', () => {

        search.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 500 })));
        const element = render();
        const retryButton = element.querySelector<HTMLButtonElement>('[role="alert"] button');

        retryButton?.click();

        expect(retryButton?.textContent).toContain('Retry');
        expect(search).toHaveBeenCalledTimes(2);

    });

});
